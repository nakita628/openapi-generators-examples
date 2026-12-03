import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaymentRequestSchema, PaymentResultSchema } from '../components'

const t = initTRPC.create()

export const authoriseRouter = t.router({
  postAuthorise: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
