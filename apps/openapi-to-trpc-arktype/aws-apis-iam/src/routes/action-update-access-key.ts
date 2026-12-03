import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionUpdateAccessKeyRouter = t.router({
  getActionUpdateAccessKey: t.procedure
    .input(
      type({
        'UserName?': type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        AccessKeyId: type('string')
          .and(/[\w]+/)
          .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Status: "'Active' | 'Inactive'",
        Action: "'UpdateAccessKey'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateAccessKey: t.procedure
    .input(type({ Action: "'UpdateAccessKey'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
