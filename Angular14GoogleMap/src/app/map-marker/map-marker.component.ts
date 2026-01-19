import { Component, OnInit } from '@angular/core';
import {MapDirectionsService} from '@angular/google-maps';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-map-marker',
  templateUrl: './map-marker.component.html',
  styleUrls: ['./map-marker.component.css']
})
export class MapMarkerComponent implements OnInit {
  directionsResults$!: Observable<google.maps.DirectionsResult | undefined>;
  constructor(public mapDirectionsService: MapDirectionsService) { }

  ngOnInit(): void {
  }
  //center: google.maps.LatLngLiteral = {lat: 24, lng: 12};
  center: google.maps.LatLng | any;
  zoom = 12;
  markerOptions: google.maps.MarkerOptions = {draggable: false};
  markerPositions: google.maps.LatLngLiteral[] = [];

  addMarker(event: google.maps.MapMouseEvent) {
    if(event.latLng != null)
    this.markerPositions.push(event.latLng.toJSON());
    console.log(event.latLng?.toJSON());
  }

//Route

  DrawRoute(event: any)
  {
    //  const request: google.maps.DirectionsRequest = {
    //    // destination: {lat: 13, lng: 4}, 
    //    // origin: {lat: 14, lng: 8},
    //    destination: {lat: 37.371590379920505, lng: -122.10661397475171}, //lat: 37.371590379920505  lng : -122.10661397475171
    //    origin: {lat: 37.38250334510488, lng: -122.11348042982983},//lat: 37.38250334510488 lng :  -122.11348042982983
    //    travelMode: google.maps.TravelMode.DRIVING
    //  };
    //  this.directionsResults$ = this.mapDirectionsService.route(request)
    //  .pipe(map(response => response.result));

    //Loop

     if(this.markerPositions.length > 1)
     {
       var startPoint :  any;
       var endPoint :  any;;
       var waypts = [];
       for(var i=0; i< this.markerPositions.length; i++)
       {
         if (i == 0) {
           //console.log(  this.markerPositions[i]);
             startPoint = {lat: this.markerPositions[i].lat, lng: this.markerPositions[i].lng};
             console.log(startPoint);
         }
        
         if (i == this.markerPositions.length - 1) {
             endPoint = {lat: this.markerPositions[i].lat, lng: this.markerPositions[i].lng};
             console.log(endPoint);
         }
        
         if ((i > 0) && (i < this.markerPositions.length - 1)) {
               waypts.push({
                   location: new google.maps.LatLng(this.markerPositions[i].lat, this.markerPositions[i].lng),
                   //stopover: true
               });

               console.log(waypts);
           }
       }

       const request: google.maps.DirectionsRequest = {
         destination: {lat: endPoint.lat, lng: endPoint.lng}, 
         origin: {lat: startPoint.lat, lng: startPoint.lng},
         waypoints: waypts,
         travelMode: google.maps.TravelMode.DRIVING
       };
       this.directionsResults$ = this.mapDirectionsService.route(request)
       .pipe(map(response => response.result));
     }
     else
       console.log("Please add another marker to display routes");
  }
}
