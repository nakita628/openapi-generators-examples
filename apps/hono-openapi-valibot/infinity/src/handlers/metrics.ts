import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    summary: 'Metrics',
    description: 'Endpoint that serves Prometheus metrics.',
    operationId: 'metrics_metrics_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
