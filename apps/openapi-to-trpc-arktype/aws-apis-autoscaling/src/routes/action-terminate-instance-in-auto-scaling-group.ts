import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionTerminateInstanceInAutoScalingGroupRouter = t.router({
  getActionTerminateInstanceInAutoScalingGroup: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        ShouldDecrementDesiredCapacity: 'boolean',
        Action: "'TerminateInstanceInAutoScalingGroup'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTerminateInstanceInAutoScalingGroup: t.procedure
    .input(type({ Action: "'TerminateInstanceInAutoScalingGroup'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
