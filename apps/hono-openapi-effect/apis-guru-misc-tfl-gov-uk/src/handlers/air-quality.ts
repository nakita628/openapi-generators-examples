import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { SystemObjectSchema } from '../components'

export const airQualityHandler = new Hono().get(
  '/AirQuality',
  describeRoute({
    deprecated: false,
    operationId: 'AirQuality_Get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
        },
        description: 'OK',
      },
    },
    summary: 'Gets air quality data feed',
    tags: ['AirQuality'],
  }),
  (c) => { throw new Error('Not implemented') },
)
