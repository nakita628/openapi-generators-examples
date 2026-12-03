import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const balanceRouter = t.router({
  getBalance: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
