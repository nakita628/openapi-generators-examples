import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListSubscriptionsByTopicRouter = t.router({
  getActionListSubscriptionsByTopic: t.procedure
    .input(
      type({
        TopicArn: 'string',
        'NextToken?': 'string',
        Action: "'ListSubscriptionsByTopic'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListSubscriptionsByTopic: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        Action: "'ListSubscriptionsByTopic'",
        Version: "'2010-03-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
