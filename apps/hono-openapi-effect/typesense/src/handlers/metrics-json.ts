import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const metricsJsonHandler = new Hono().get(
  '/metrics.json',
  describeRoute({
    tags: ['operations'],
    summary: 'Get current RAM, CPU, Disk & Network usage metrics.',
    description: 'Retrieve the metrics.',
    operationId: 'retrieveMetrics',
    responses: {
      '200': {
        description: 'Metrics fetched.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
