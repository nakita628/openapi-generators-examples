import { Elysia } from 'elysia'
import { MetricsModel } from './model'

export const metrics = new Elysia().get('/metrics', ({ query }) => { throw new Error('Not implemented') }, {
  query: MetricsModel.GetMetricsQuery,
  response: { 200: MetricsModel.GetMetricsResponse200 },
  detail: { tags: ['Health'], summary: 'Get-Metrics (since v2.21.3)', operationId: 'GetMetrics' },
})
