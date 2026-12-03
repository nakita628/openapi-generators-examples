import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    summary: 'Prometheus metrics',
    operationId: 'metrics',
    description: 'Prometheus metrics for the gateway',
    tags: ['internal'],
    responses: { '200': { description: 'Prometheus metrics in text format' } },
  }),
  (c) => { throw new Error('Not implemented') },
)
