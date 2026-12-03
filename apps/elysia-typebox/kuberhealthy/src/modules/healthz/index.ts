import { Elysia, t } from 'elysia'
import { HealthzModel } from './model'

export const healthz = new Elysia().get('/healthz', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 503: t.Void() },
  detail: { tags: [], summary: 'Quick health check', operationId: 'getHealthz' },
})
