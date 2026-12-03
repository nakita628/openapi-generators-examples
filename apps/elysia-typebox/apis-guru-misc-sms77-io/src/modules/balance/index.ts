import { Elysia, t } from 'elysia'
import { BalanceModel } from './model'

export const balance = new Elysia().get('/balance', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['balance'], operationId: 'Balance' },
})
