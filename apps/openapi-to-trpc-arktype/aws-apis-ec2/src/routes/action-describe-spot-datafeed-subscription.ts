import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeSpotDatafeedSubscriptionRouter = t.router({
  getActionDescribeSpotDatafeedSubscription: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Action: "'DescribeSpotDatafeedSubscription'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSpotDatafeedSubscription: t.procedure
    .input(type({ Action: "'DescribeSpotDatafeedSubscription'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
