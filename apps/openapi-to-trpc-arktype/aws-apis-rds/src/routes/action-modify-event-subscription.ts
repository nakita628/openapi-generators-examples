import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyEventSubscriptionRouter = t.router({
  getActionModifyEventSubscription: t.procedure
    .input(
      type({
        SubscriptionName: 'string',
        'SnsTopicArn?': 'string',
        'SourceType?': 'string',
        'EventCategories?': type(type(StringSchema).and('unknown')).array(),
        'Enabled?': 'boolean',
        Action: "'ModifyEventSubscription'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyEventSubscription: t.procedure
    .input(type({ Action: "'ModifyEventSubscription'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
