import { Elysia, t } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia().get('/health', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['Stats'], summary: 'Health', description: 'Health', operationId: 'health' },
})
