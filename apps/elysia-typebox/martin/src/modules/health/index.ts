import { Elysia, t } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia().get('/health', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['crate::srv'],
    summary: 'Return 200 OK if healthy. Used for readiness and liveness probes.',
    operationId: 'get_health',
  },
})
