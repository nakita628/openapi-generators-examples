import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchContactsListsQQ: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
