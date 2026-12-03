import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const interferenceRouter = t.router({
  getInterference: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ network: Schema.String, name: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
