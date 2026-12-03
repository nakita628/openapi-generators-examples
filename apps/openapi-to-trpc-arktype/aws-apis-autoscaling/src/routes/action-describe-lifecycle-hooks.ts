import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AsciiStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLifecycleHooksRouter = t.router({
  getActionDescribeLifecycleHooks: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'LifecycleHookNames?': type(type(AsciiStringMaxLen255Schema).array()).and(
          type('unknown[] <= 50'),
        ),
        Action: "'DescribeLifecycleHooks'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLifecycleHooks: t.procedure
    .input(type({ Action: "'DescribeLifecycleHooks'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
