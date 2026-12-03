import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaymentRequestSchema, PaymentResponseSchema } from '../components'

const t = initTRPC.create()

export const paymentRouter = t.router({
  postPayment: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
