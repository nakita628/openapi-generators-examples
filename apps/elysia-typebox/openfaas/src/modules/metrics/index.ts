import { Elysia, t } from 'elysia'
import { MetricsModel } from './model'

export const metrics = new Elysia().get('/metrics', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['internal'],
    summary: 'Prometheus metrics',
    description: 'Prometheus metrics for the gateway',
    operationId: 'metrics',
  },
})
