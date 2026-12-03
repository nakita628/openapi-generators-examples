import { Elysia, t } from 'elysia'
import { BalanceModel } from './model'

export const balance = new Elysia().get('/balance', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 500: BalanceModel.BalanceGetResponse500 },
  detail: {
    tags: [],
    summary: 'Balance',
    description: 'Check account balance',
    operationId: 'BalanceGet',
  },
})
