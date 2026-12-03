import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
            schema: resolver(type('string')),
            examples: { metrics: { $ref: '#/components/examples/metrics' } },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
