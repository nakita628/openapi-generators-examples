import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    description: 'Endpoint that serves Prometheus metrics.',
    operationId: 'metrics_metrics_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: {} } },
        description: 'Successful Response',
      },
    },
    summary: 'Metrics',
  }),
  (c) => { throw new Error('Not implemented') },
)
