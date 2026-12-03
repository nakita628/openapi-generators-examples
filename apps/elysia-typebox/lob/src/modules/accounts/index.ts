import { Elysia, t } from 'elysia'
import { AccountsModel } from './model'

export const accounts = new Elysia().get('/accounts', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Accounts', 'Lob Credits'],
    summary: 'Get Lob Credits Balance',
    description: "Returns the account's current balance of Lob Credits.",
    operationId: 'get_lob_credits_balance',
  },
})
