import { Elysia } from 'elysia'
import { MetricsJsonModel } from './model'

export const metricsJson = new Elysia().get('/metrics.json', () => { throw new Error('Not implemented') }, {
  response: { 200: MetricsJsonModel.retrieveMetricsResponse200 },
  detail: {
    tags: ['operations'],
    summary: 'Get current RAM, CPU, Disk & Network usage metrics.',
    description: 'Retrieve the metrics.',
    operationId: 'retrieveMetrics',
  },
})
