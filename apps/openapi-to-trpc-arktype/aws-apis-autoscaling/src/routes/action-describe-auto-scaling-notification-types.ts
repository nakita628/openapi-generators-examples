import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeAutoScalingNotificationTypesRouter = t.router({
  getActionDescribeAutoScalingNotificationTypes: t.procedure
    .input(type({ Action: "'DescribeAutoScalingNotificationTypes'", Version: "'2011-01-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAutoScalingNotificationTypes: t.procedure
    .input(type({ Action: "'DescribeAutoScalingNotificationTypes'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
