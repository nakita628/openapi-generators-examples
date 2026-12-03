import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const dagSourcesRouter = t.router({
  getDagSourcesFileToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_token: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ content: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
