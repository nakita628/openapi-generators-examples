import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PaymentRequestCreateInputSchema,
  PaymentRequestSchema,
  PaymentRequestsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const paymentRequestsRouter = t.router({
  getPaymentRequests: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'currency?': 'string',
        'external_customer_id?': 'string',
        'payment_status?': "'pending' | 'failed' | 'succeeded'",
        'billing_entity_codes[]?': 'string[]',
      }),
    )
    .output(PaymentRequestsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentRequests: t.procedure
    .input(PaymentRequestCreateInputSchema)
    .output(PaymentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentRequestsLagoId: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(PaymentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
