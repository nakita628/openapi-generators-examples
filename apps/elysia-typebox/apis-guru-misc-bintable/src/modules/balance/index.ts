import { Elysia, t } from 'elysia'
import { BalanceModel } from './model'

export const balance = new Elysia().get('/balance', ({ query }) => { throw new Error('Not implemented') }, {
  query: BalanceModel.balanceLookupQuery,
  response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 422: t.Void() },
  detail: {
    tags: ['Balance'],
    summary: 'Check Balance',
    description: 'Get Account balance and expiry',
    operationId: 'balanceLookup',
  },
})
