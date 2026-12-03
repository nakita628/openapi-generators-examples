import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaymentReceiptSchema, PaymentReceiptsPaginatedSchema } from '../components'

const t = initTRPC.create()

export const paymentReceiptsRouter = t.router({
  getPaymentReceipts: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'invoice_id?': 'string.uuid',
      }),
    )
    .output(PaymentReceiptsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentReceiptsLagoId: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(PaymentReceiptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
