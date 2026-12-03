import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { SystemObjectSchema } from '../components'

export const airQualityHandler = new Hono().get(
  '/AirQuality',
  describeRoute({
    deprecated: false,
    operationId: 'AirQuality_Get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(SystemObjectSchema) },
          'application/xml': { schema: resolver(SystemObjectSchema) },
          'text/json': { schema: resolver(SystemObjectSchema) },
          'text/xml': { schema: resolver(SystemObjectSchema) },
        },
        description: 'OK',
      },
    },
    summary: 'Gets air quality data feed',
    tags: ['AirQuality'],
  }),
  (c) => { throw new Error('Not implemented') },
)
