import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModificationResultSchema, VoidPendingRefundRequestSchema } from '../components'

const t = initTRPC.create()

export const voidPendingRefundRouter = t.router({
  postVoidPendingRefund: t.procedure
    .input(Schema.toStandardSchemaV1(VoidPendingRefundRequestSchema))
    .output(Schema.toStandardSchemaV1(ModificationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
