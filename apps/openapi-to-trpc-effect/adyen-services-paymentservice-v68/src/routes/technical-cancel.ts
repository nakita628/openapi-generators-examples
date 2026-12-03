import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModificationResultSchema, TechnicalCancelRequestSchema } from '../components'

const t = initTRPC.create()

export const technicalCancelRouter = t.router({
  postTechnicalCancel: t.procedure
    .input(Schema.toStandardSchemaV1(TechnicalCancelRequestSchema))
    .output(Schema.toStandardSchemaV1(ModificationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
