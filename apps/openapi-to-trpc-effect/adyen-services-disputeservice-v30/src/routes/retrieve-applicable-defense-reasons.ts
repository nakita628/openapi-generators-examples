import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefenseReasonsRequestSchema, DefenseReasonsResponseSchema } from '../components'

const t = initTRPC.create()

export const retrieveApplicableDefenseReasonsRouter = t.router({
  postRetrieveApplicableDefenseReasons: t.procedure
    .input(Schema.toStandardSchemaV1(DefenseReasonsRequestSchema))
    .output(Schema.toStandardSchemaV1(DefenseReasonsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
