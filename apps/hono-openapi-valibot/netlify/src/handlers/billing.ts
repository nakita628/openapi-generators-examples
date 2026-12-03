import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { PaymentMethodSchema, ErrorResponse } from '../components'

export const billingHandler = new Hono().get(
  '/billing/payment_methods',
  describeRoute({
    operationId: 'listPaymentMethodsForUser',
    summary: 'List payment methods',
    tags: ['paymentMethod'],
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(v.array(PaymentMethodSchema)) } },
      },
      default: ErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
