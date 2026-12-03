import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModificationResultSchema, RefundRequestSchema } from '../components'

const t = initTRPC.create()

export const refundRouter = t.router({
  postRefund: t.procedure
    .input(Schema.toStandardSchemaV1(RefundRequestSchema))
    .output(Schema.toStandardSchemaV1(ModificationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
