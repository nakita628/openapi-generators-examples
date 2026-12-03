import { Elysia } from 'elysia'
import { MetricsModel } from './model'

export const metrics = new Elysia().get('/metrics', () => { throw new Error('Not implemented') }, {
  response: { 200: MetricsModel.metrics_metrics_getResponse200 },
  detail: {
    tags: [],
    summary: 'Metrics',
    description: 'Endpoint that serves Prometheus metrics.',
    operationId: 'metrics_metrics_get',
  },
})
