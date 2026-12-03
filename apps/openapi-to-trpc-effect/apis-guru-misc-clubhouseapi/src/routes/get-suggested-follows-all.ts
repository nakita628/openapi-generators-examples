import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getSuggestedFollowsAllRouter = t.router({
  getGetSuggestedFollowsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          in_onboarding: Schema.optionalKey(Schema.Boolean),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
