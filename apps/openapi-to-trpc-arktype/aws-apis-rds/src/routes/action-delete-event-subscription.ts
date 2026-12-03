import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteEventSubscriptionRouter = t.router({
  getActionDeleteEventSubscription: t.procedure
    .input(
      type({
        SubscriptionName: 'string',
        Action: "'DeleteEventSubscription'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteEventSubscription: t.procedure
    .input(type({ Action: "'DeleteEventSubscription'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
