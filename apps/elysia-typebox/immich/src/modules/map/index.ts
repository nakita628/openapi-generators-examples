import { Elysia } from 'elysia'
import {
  MapMarkerResponseDtoSchema,
  MapReverseGeocodeResponseDtoSchema,
} from '../../components/schemas'
import { MapModel } from './model'

export const map = new Elysia()
  .model({
    MapMarkerResponseDto: MapMarkerResponseDtoSchema,
    MapReverseGeocodeResponseDto: MapReverseGeocodeResponseDtoSchema,
  })
  .get('/map/markers', ({ query }) => { throw new Error('Not implemented') }, {
    query: MapModel.getMapMarkersQuery,
    response: { 200: MapModel.getMapMarkersResponse200 },
    detail: {
      tags: ['Map'],
      summary: 'Retrieve map markers',
      description:
        'Retrieve a list of latitude and longitude coordinates for every asset with location data.',
      operationId: 'getMapMarkers',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/map/reverse-geocode', ({ query }) => { throw new Error('Not implemented') }, {
    query: MapModel.reverseGeocodeQuery,
    response: { 200: MapModel.reverseGeocodeResponse200 },
    detail: {
      tags: ['Map'],
      summary: 'Reverse geocode coordinates',
      description:
        'Retrieve location information (e.g., city, country) for given latitude and longitude coordinates.',
      operationId: 'reverseGeocode',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
