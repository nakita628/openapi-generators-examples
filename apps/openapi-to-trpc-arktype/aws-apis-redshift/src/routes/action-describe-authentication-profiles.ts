import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeAuthenticationProfilesRouter = t.router({
  getActionDescribeAuthenticationProfiles: t.procedure
    .input(
      type({
        'AuthenticationProfileName?': type('string')
          .and(/^[a-zA-Z0-9\-]+$/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        Action: "'DescribeAuthenticationProfiles'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAuthenticationProfiles: t.procedure
    .input(type({ Action: "'DescribeAuthenticationProfiles'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
