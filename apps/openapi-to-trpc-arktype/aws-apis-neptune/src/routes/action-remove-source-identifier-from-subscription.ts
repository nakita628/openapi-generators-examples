import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRemoveSourceIdentifierFromSubscriptionRouter = t.router({
  getActionRemoveSourceIdentifierFromSubscription: t.procedure
    .input(
      type({
        SubscriptionName: 'string',
        SourceIdentifier: 'string',
        Action: "'RemoveSourceIdentifierFromSubscription'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveSourceIdentifierFromSubscription: t.procedure
    .input(type({ Action: "'RemoveSourceIdentifierFromSubscription'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
