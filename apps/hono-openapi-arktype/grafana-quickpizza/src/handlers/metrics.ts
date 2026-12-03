import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    tags: ['system'],
    summary: 'Prometheus metrics',
    description: 'Get Prometheus metrics',
    operationId: 'getMetrics',
    responses: {
      '200': {
        description: 'Metrics returned',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
