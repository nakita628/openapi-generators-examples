import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const indexExistsRouter = t.router({
  getIndexExists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexName: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
