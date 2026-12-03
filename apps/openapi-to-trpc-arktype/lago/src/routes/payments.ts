import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaymentCreateInputSchema, PaymentSchema, PaymentsPaginatedSchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  getPayments: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'external_customer_id?': 'string',
        'invoice_id?': 'string.uuid',
      }),
    )
    .output(PaymentsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayments: t.procedure
    .input(PaymentCreateInputSchema)
    .output(PaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsLagoId: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(PaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
