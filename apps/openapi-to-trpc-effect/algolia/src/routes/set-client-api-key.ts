import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const setClientApiKeyRouter = t.router({
  getSetClientApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
