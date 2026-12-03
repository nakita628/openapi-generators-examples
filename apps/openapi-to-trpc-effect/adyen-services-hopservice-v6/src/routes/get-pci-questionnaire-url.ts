import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPciUrlRequestSchema, GetPciUrlResponseSchema } from '../components'

const t = initTRPC.create()

export const getPciQuestionnaireUrlRouter = t.router({
  postGetPciQuestionnaireUrl: t.procedure
    .input(Schema.toStandardSchemaV1(GetPciUrlRequestSchema))
    .output(Schema.toStandardSchemaV1(GetPciUrlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
