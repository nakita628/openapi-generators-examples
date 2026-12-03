import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { PaymentAccountViewSchema, ErrorResponse } from '../components'

export const commerceHandler = new Hono().get(
  '/commerce/payment-accounts/2026-09/status',
  describeRoute({
    tags: ['Basic'],
    summary: "Retrieve status and general information about a portal's payments account.",
    description:
      "Retrieve the status of payment accounts in your HubSpot account. This endpoint provides information about the account's ability to transact and payout, its enrollment state, when or if it has transacted last, and the types of payment processors it is eligible for. Use this to monitor and manage your payment account's operational status.",
    operationId: 'get-/commerce/payment-accounts/2026-09/status',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PaymentAccountViewSchema)),
            example: null,
          },
        },
      },
      default: ErrorResponse,
    },
    security: [{ oauth2: ['cpq.quotes.write'] }, { oauth2: ['commerce.payment_accounts.read'] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
