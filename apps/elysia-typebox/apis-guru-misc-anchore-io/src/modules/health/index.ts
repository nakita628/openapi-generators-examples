import { Elysia, t } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia().get('/health', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: [],
    description: 'Health check, returns 200 and no body if service is running',
    operationId: 'health_check',
  },
})
