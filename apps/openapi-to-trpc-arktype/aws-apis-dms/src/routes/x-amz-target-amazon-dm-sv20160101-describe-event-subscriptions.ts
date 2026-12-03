import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeEventSubscriptionsResponseSchema,
  FilterListSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEventSubscriptions: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        'SubscriptionName?': type(StringSchema).and(
          type('unknown').describe('The name of the DMS event subscription to be described.'),
        ),
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            '<p>Filters applied to event subscriptions.</p> <p>Valid filter names: event-subscription-arn | event-subscription-id </p>',
          ),
        ),
      }),
    )
    .output(DescribeEventSubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
