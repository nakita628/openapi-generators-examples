import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    operationId: 'GetPrometheusMetrics',
    tags: ['Metrics'],
    description: 'See Prometheus documentation for a complete data model.',
    summary: 'Query server for exposed Prometheus metrics',
    servers: [{ url: 'http://localhost:8080' }],
    responses: {
      '200': {
        description: 'Successfully returned Prometheus metrics',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
