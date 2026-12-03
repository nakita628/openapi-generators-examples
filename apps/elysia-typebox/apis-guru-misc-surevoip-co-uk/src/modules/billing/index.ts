import { Elysia, t } from 'elysia'
import { BillingModel } from './model'

export const billing = new Elysia().get('/billing', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['billing'], summary: 'List global billing detail', operationId: 'getBilling' },
})
