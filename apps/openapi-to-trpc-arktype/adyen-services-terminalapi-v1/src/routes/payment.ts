import { initTRPC, TRPCError } from '@trpc/server'
import { PaymentRequestSchema, PaymentResponseSchema } from '../components'

const t = initTRPC.create()

export const paymentRouter = t.router({
  postPayment: t.procedure
    .input(PaymentRequestSchema)
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
