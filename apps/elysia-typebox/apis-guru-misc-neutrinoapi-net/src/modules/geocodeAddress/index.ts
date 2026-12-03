import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  GeocodeAddressResponseSchema,
  LocationSchema,
  TimezoneSchema,
} from '../../components/schemas'
import { GeocodeAddressModel } from './model'

export const geocodeAddress = new Elysia()
  .model({
    APIError: APIErrorSchema,
    GeocodeAddressResponse: GeocodeAddressResponseSchema,
    Location: LocationSchema,
    Timezone: TimezoneSchema,
  })
  .get('/geocode-address', ({ query }) => { throw new Error('Not implemented') }, {
    query: GeocodeAddressModel.GeocodeAddressQuery,
    response: {
      200: 'GeocodeAddressResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Geolocation'],
      summary: 'Geocode Address',
      description: 'Geocode an address, partial address or just the name of a place',
      operationId: 'GeocodeAddress',
    },
  })
