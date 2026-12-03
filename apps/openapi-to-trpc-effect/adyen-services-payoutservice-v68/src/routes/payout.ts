import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PayoutRequestSchema, PayoutResponseSchema } from '../components'

const t = initTRPC.create()

export const payoutRouter = t.router({
  postPayout: t.procedure
    .input(Schema.toStandardSchemaV1(PayoutRequestSchema))
    .output(Schema.toStandardSchemaV1(PayoutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
