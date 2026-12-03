import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdjustAuthorisationRequestSchema, ModificationResultSchema } from '../components'

const t = initTRPC.create()

export const adjustAuthorisationRouter = t.router({
  postAdjustAuthorisation: t.procedure
    .input(Schema.toStandardSchemaV1(AdjustAuthorisationRequestSchema))
    .output(Schema.toStandardSchemaV1(ModificationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
