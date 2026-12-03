import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubscriptionSchema, UsageRecordSchema, UsageRecordsListSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptionsSubscriptionId: t.procedure
    .input(type({ subscriptionId: 'string.uuid' }))
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecords: t.procedure
    .input(
      type({
        subscriptionId: 'string.uuid',
        subscriptionItemId: 'string.uuid',
        quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The initial quantity for the usage record. Must be a whole number that is greater than or equal to 0',
        ),
        timestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('DateTime in UTC of when the the product was consumed/used'),
      }),
    )
    .output(UsageRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordId: t.procedure
    .input(
      type({
        subscriptionId: 'string.uuid',
        subscriptionItemId: 'string.uuid',
        usageRecordId: 'string.uuid',
        quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The new quantity for the usage record. Must be a whole number that is greater than or equal to 0',
        ),
      }),
    )
    .output(UsageRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsageRecords: t.procedure
    .input(type({ subscriptionId: 'string.uuid' }))
    .output(UsageRecordsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
