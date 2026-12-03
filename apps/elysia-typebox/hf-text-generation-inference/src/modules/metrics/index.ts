import { Elysia, t } from 'elysia'
import { MetricsModel } from './model'

export const metrics = new Elysia().get('/metrics', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Text Generation Inference'],
    summary: 'Prometheus metrics scrape endpoint',
    operationId: 'metrics',
  },
})
