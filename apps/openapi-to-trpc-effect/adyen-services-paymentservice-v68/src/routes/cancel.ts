import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelRequestSchema, ModificationResultSchema } from '../components'

const t = initTRPC.create()

export const cancelRouter = t.router({
  postCancel: t.procedure
    .input(Schema.toStandardSchemaV1(CancelRequestSchema))
    .output(Schema.toStandardSchemaV1(ModificationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
