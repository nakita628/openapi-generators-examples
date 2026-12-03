import { Elysia, t } from 'elysia'
import { TopupsModel } from './model'

export const topups = new Elysia().get('/topups', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['topups'], summary: 'List all account credit topups', operationId: 'getTopups' },
})
