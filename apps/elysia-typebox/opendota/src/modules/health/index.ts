import { Elysia, t } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia().get('/health', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['health'],
    summary: 'GET /health',
    description: 'Get service health data',
    operationId: 'get_health',
  },
})
