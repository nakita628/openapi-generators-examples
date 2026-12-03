import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(type('string')) } },
        description: 'Metrics in Prometheus format retrieved successfully.',
      },
      '404': { description: 'The metrics endpoint is not enabled.' },
    },
    operationId: 'metrics',
    description: 'Retrieves the bridge metrics in Prometheus format.',
  }),
  (c) => { throw new Error('Not implemented') },
)
