import { Elysia, t } from 'elysia'
import { MetricsModel } from './model'

export const metrics = new Elysia().get('/metrics', ({ query }) => { throw new Error('Not implemented') }, {
  query: MetricsModel.metricsQuery,
  response: { 200: t.Void(), '4XX': t.Void() },
  detail: {
    tags: ['Service'],
    summary: 'Collect Prometheus metrics data',
    description:
      'Collect metrics data including app info, collections info, cluster info and statistics',
    operationId: 'metrics',
  },
})
