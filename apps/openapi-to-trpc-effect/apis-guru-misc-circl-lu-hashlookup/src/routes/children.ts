import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const childrenRouter = t.router({
  getChildrenSha1CountCursor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sha1: Schema.String,
          count: Schema.Number.check(Schema.isInt()),
          cursor: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
