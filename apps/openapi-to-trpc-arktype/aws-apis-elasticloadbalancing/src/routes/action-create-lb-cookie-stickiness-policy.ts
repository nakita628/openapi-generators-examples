import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateLBCookieStickinessPolicyRouter = t.router({
  getActionCreateLBCookieStickinessPolicy: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        PolicyName: 'string',
        'CookieExpirationPeriod?': 'number.integer',
        Action: "'CreateLBCookieStickinessPolicy'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLBCookieStickinessPolicy: t.procedure
    .input(type({ Action: "'CreateLBCookieStickinessPolicy'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
