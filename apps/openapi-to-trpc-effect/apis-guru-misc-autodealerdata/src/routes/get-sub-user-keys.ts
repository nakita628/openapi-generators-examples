import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const getSubUserKeysRouter = t.router({
  getGetSubUserKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String, apiKey: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
