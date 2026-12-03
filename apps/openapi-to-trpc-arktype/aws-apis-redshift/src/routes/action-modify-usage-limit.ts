import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyUsageLimitRouter = t.router({
  getActionModifyUsageLimit: t.procedure
    .input(
      type({
        UsageLimitId: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Amount?': 'number.integer',
        'BreachAction?': "'log' | 'emit-metric' | 'disable'",
        Action: "'ModifyUsageLimit'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyUsageLimit: t.procedure
    .input(type({ Action: "'ModifyUsageLimit'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
