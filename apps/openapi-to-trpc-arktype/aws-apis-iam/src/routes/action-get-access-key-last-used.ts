import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetAccessKeyLastUsedRouter = t.router({
  getActionGetAccessKeyLastUsed: t.procedure
    .input(
      type({
        AccessKeyId: type('string')
          .and(/[\w]+/)
          .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: "'GetAccessKeyLastUsed'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccessKeyLastUsed: t.procedure
    .input(type({ Action: "'GetAccessKeyLastUsed'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
