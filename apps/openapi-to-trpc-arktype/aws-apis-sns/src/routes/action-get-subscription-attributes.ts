import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetSubscriptionAttributesRouter = t.router({
  getActionGetSubscriptionAttributes: t.procedure
    .input(
      type({
        SubscriptionArn: 'string',
        Action: "'GetSubscriptionAttributes'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSubscriptionAttributes: t.procedure
    .input(type({ Action: "'GetSubscriptionAttributes'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
