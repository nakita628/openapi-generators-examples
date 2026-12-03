import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModifyRequestSchema, ModifyResponseSchema } from '../components'

const t = initTRPC.create()

export const confirmThirdPartyRouter = t.router({
  postConfirmThirdParty: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
