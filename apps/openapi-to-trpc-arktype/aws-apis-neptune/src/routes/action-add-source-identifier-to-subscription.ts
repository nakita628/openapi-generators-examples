import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAddSourceIdentifierToSubscriptionRouter = t.router({
  getActionAddSourceIdentifierToSubscription: t.procedure
    .input(
      type({
        SubscriptionName: 'string',
        SourceIdentifier: 'string',
        Action: "'AddSourceIdentifierToSubscription'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddSourceIdentifierToSubscription: t.procedure
    .input(type({ Action: "'AddSourceIdentifierToSubscription'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
