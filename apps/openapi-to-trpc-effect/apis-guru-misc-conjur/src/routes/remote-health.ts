import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const remoteHealthRouter = t.router({
  getRemoteHealthRemote: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ remote: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
