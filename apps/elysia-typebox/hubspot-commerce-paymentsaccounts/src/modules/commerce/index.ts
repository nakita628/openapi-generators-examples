import { Elysia, t } from 'elysia'
import { PaymentAccountViewSchema } from '../../components/schemas'
import { CommerceModel } from './model'

export const commerce = new Elysia()
  .model({ PaymentAccountView: PaymentAccountViewSchema })
  .get('/commerce/payment-accounts/2026-09/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PaymentAccountView', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: "Retrieve status and general information about a portal's payments account.",
      description:
        "Retrieve the status of payment accounts in your HubSpot account. This endpoint provides information about the account's ability to transact and payout, its enrollment state, when or if it has transacted last, and the types of payment processors it is eligible for. Use this to monitor and manage your payment account's operational status.",
      operationId: 'get-/commerce/payment-accounts/2026-09/status',
      security: [{ oauth2: ['cpq.quotes.write'] }, { oauth2: ['commerce.payment_accounts.read'] }],
    },
  })
