import { Elysia } from 'elysia'
import {
  GHErrorSchema,
  GeocodingLocationSchema,
  GeocodingPointSchema,
  GeocodingResponseSchema,
} from '../../components/schemas'
import { GeocodeModel } from './model'

export const geocode = new Elysia()
  .model({
    GHError: GHErrorSchema,
    GeocodingLocation: GeocodingLocationSchema,
    GeocodingPoint: GeocodingPointSchema,
    GeocodingResponse: GeocodingResponseSchema,
  })
  .get('/geocode', ({ query }) => { throw new Error('Not implemented') }, {
    query: GeocodeModel.getGeocodeQuery,
    response: { 200: 'GeocodingResponse', default: 'GHError' },
    detail: {
      tags: ['Geocoding API'],
      summary: 'Geocoding Endpoint',
      description:
        '\n### Introduction\n\n![Geocoding Example](./img/geocoding-example.png)\n\n_Geocoding_ describes the process of transforming an textual address representation to a coordinate (`latitude,longitude`).\nFor example the conversion from `Berlin` to `52.5170365,13.3888599`.\n\n_Reverse geocoding_ converts a coordinate to a textual address representation or place name. Find out more about Geocoding itself on [Wikipedia](http://en.wikipedia.org/wiki/Geocoding).\n',
      operationId: 'getGeocode',
    },
  })
