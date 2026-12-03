import { Elysia } from 'elysia'
import { MetricsModel } from './model'

export const metrics = new Elysia().get('/metrics', () => { throw new Error('Not implemented') }, {
  response: { 200: MetricsModel.metrics_metrics_getResponse200 },
  detail: {
    tags: ['App'],
    summary: 'Metrics',
    description:
      '**Access:** Admin role required.\n\nExpose Prometheus metrics endpoint and update metrics with latest stats',
    operationId: 'metrics_metrics_get',
    security: [{ frigateAdminAuth: [] }],
  },
})
