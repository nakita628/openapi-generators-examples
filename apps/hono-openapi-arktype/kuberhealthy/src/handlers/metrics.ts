import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    summary: 'Retrieve Prometheus metrics for checks',
    responses: {
      '200': {
        description: 'Metrics in Prometheus format',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
