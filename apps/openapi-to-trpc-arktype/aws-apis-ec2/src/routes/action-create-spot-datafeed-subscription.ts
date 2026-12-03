import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateSpotDatafeedSubscriptionRouter = t.router({
  getActionCreateSpotDatafeedSubscription: t.procedure
    .input(
      type({
        Bucket: 'string',
        'DryRun?': 'boolean',
        'Prefix?': 'string',
        Action: "'CreateSpotDatafeedSubscription'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSpotDatafeedSubscription: t.procedure
    .input(type({ Action: "'CreateSpotDatafeedSubscription'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
