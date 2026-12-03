import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    operationId: 'metricsGet',
    summary: 'Retrieve Budibase tenant metrics',
    description: 'Output metrics in OpenMetrics format compatible with Prometheus',
    tags: ['metrics'],
    responses: {
      '200': {
        description: 'Returns tenant metrics.',
        content: {
          'text/plain': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            examples: { metrics: { $ref: '#/components/examples/metrics' } },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
