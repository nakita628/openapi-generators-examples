import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubmitRequestSchema, SubmitResponseSchema } from '../components'

const t = initTRPC.create()

export const submitThirdPartyRouter = t.router({
  postSubmitThirdParty: t.procedure
    .input(Schema.toStandardSchemaV1(SubmitRequestSchema))
    .output(Schema.toStandardSchemaV1(SubmitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
