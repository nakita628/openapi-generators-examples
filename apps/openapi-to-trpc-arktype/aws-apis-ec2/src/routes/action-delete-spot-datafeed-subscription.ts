import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteSpotDatafeedSubscriptionRouter = t.router({
  getActionDeleteSpotDatafeedSubscription: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Action: "'DeleteSpotDatafeedSubscription'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSpotDatafeedSubscription: t.procedure
    .input(type({ Action: "'DeleteSpotDatafeedSubscription'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
