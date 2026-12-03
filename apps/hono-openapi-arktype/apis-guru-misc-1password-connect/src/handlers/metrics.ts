import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    description: 'See Prometheus documentation for a complete data model.',
    operationId: 'GetPrometheusMetrics',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(type('string')) } },
        description: 'Successfully returned Prometheus metrics',
      },
    },
    servers: [{ url: 'http://localhost:8080' }],
    summary: 'Query server for exposed Prometheus metrics',
    tags: ['Metrics'],
  }),
  (c) => { throw new Error('Not implemented') },
)
