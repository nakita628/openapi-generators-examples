import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  GeocodeReverseResponseSchema,
  TimezoneSchema,
} from '../../components/schemas'
import { GeocodeReverseModel } from './model'

export const geocodeReverse = new Elysia()
  .model({
    APIError: APIErrorSchema,
    GeocodeReverseResponse: GeocodeReverseResponseSchema,
    Timezone: TimezoneSchema,
  })
  .get('/geocode-reverse', ({ query }) => { throw new Error('Not implemented') }, {
    query: GeocodeReverseModel.GeocodeReverseQuery,
    response: {
      200: 'GeocodeReverseResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Geolocation'],
      summary: 'Geocode Reverse',
      description:
        'Convert a geographic coordinate (latitude and longitude) into a real world address',
      operationId: 'GeocodeReverse',
    },
  })
