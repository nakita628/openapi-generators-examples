import { Elysia, t } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia().get('/health', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['Health'], summary: 'Check-Health', operationId: 'CheckHealth' },
})
