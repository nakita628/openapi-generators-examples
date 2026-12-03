import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionExecutePolicyRouter = t.router({
  getActionExecutePolicy: t.procedure
    .input(
      type({
        'AutoScalingGroupName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        PolicyName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'HonorCooldown?': 'boolean',
        'MetricValue?': 'number',
        'BreachThreshold?': 'number',
        Action: "'ExecutePolicy'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExecutePolicy: t.procedure
    .input(type({ Action: "'ExecutePolicy'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
