import { Elysia, t } from 'elysia'
import { ReferralModel } from './model'

export const referral = new Elysia().get('/referral/accounts', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Referral Accounts'],
    summary: 'Get List of Referral Accounts',
    operationId: 'Get List of Referral Accounts',
  },
})
