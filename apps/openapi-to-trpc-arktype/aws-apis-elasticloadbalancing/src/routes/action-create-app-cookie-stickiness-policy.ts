import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateAppCookieStickinessPolicyRouter = t.router({
  getActionCreateAppCookieStickinessPolicy: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        PolicyName: 'string',
        CookieName: 'string',
        Action: "'CreateAppCookieStickinessPolicy'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateAppCookieStickinessPolicy: t.procedure
    .input(type({ Action: "'CreateAppCookieStickinessPolicy'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
