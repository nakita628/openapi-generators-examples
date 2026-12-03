import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    deprecated: false,
    operationId: 'GetMetrics',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
        description: '',
      },
    },
    summary: 'Get-Metrics (since v2.21.3)',
    tags: ['Health'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
