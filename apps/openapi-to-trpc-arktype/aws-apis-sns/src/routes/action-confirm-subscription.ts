import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionConfirmSubscriptionRouter = t.router({
  getActionConfirmSubscription: t.procedure
    .input(
      type({
        TopicArn: 'string',
        Token: 'string',
        'AuthenticateOnUnsubscribe?': 'string',
        Action: "'ConfirmSubscription'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionConfirmSubscription: t.procedure
    .input(type({ Action: "'ConfirmSubscription'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
