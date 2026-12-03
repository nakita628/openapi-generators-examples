import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeInstanceEventNotificationAttributesRouter = t.router({
  getActionDescribeInstanceEventNotificationAttributes: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Action: "'DescribeInstanceEventNotificationAttributes'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceEventNotificationAttributes: t.procedure
    .input(
      type({ Action: "'DescribeInstanceEventNotificationAttributes'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
