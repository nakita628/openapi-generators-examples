import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    tags: ['App'],
    summary: 'Metrics',
    description:
      '**Access:** Admin role required.\n\nExpose Prometheus metrics endpoint and update metrics with latest stats',
    operationId: 'metrics_metrics_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
