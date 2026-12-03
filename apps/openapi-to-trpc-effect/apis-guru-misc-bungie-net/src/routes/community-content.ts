import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const CommunityContentRouter = t.router({
  getCommunityContentGetSortMediaFilterPage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mediaFilter: Schema.Number.check(Schema.isInt32()),
          page: Schema.Number.check(Schema.isInt32()),
          sort: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
