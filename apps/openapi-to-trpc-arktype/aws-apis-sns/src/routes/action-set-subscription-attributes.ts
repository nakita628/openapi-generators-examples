import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetSubscriptionAttributesRouter = t.router({
  getActionSetSubscriptionAttributes: t.procedure
    .input(
      type({
        SubscriptionArn: 'string',
        AttributeName: 'string',
        'AttributeValue?': 'string',
        Action: "'SetSubscriptionAttributes'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSubscriptionAttributes: t.procedure
    .input(type({ Action: "'SetSubscriptionAttributes'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
