import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UtilityRequestSchema, UtilityResponseSchema } from '../components'

const t = initTRPC.create()

export const originKeysRouter = t.router({
  postOriginKeys: t.procedure
    .input(Schema.toStandardSchemaV1(UtilityRequestSchema))
    .output(Schema.toStandardSchemaV1(UtilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
