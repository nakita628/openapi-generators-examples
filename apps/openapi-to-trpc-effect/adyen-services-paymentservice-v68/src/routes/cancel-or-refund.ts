import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelOrRefundRequestSchema, ModificationResultSchema } from '../components'

const t = initTRPC.create()

export const cancelOrRefundRouter = t.router({
  postCancelOrRefund: t.procedure
    .input(Schema.toStandardSchemaV1(CancelOrRefundRequestSchema))
    .output(Schema.toStandardSchemaV1(ModificationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
