import { Elysia, t } from 'elysia'
import { MetricsModel } from './model'

export const metrics = new Elysia().get('/metrics', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Metrics'],
    summary: 'Query server for exposed Prometheus metrics',
    description: 'See Prometheus documentation for a complete data model.',
    operationId: 'GetPrometheusMetrics',
  },
})
