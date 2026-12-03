import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaymentIntentSchema } from '../components'

const t = initTRPC.create()

export const paymentIntentsRouter = t.router({
  getPaymentIntentsPaymentIntentId: t.procedure
    .input(type({ 'payment-intent-id': 'string' }))
    .output(
      type({
        payment_intent: PaymentIntentSchema.describe(
          'Resource object representing payment_intent\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentIntentsPaymentIntentId: t.procedure
    .input(type({ 'payment-intent-id': 'string' }))
    .output(
      type({
        payment_intent: PaymentIntentSchema.describe(
          'Resource object representing payment_intent\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentIntents: t.procedure
    .output(
      type({
        payment_intent: PaymentIntentSchema.describe(
          'Resource object representing payment_intent\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
