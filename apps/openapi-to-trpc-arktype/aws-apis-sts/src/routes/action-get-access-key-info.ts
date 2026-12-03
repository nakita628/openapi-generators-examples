import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetAccessKeyInfoRouter = t.router({
  getActionGetAccessKeyInfo: t.procedure
    .input(
      type({
        AccessKeyId: type('string')
          .and(/[\w]*/)
          .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: "'GetAccessKeyInfo'",
        Version: "'2011-06-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccessKeyInfo: t.procedure
    .input(type({ Action: "'GetAccessKeyInfo'", Version: "'2011-06-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
