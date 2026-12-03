import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OmnichannelSubscriptionItemScheduledChangeSchema } from '../components'

const t = initTRPC.create()

export const omnichannelSubscriptionItemsRouter = t.router({
  getOmnichannelSubscriptionItemsOmnichannelSubscriptionItemIdScheduledChanges: t.procedure
    .input(
      type({
        'omnichannel-subscription-item-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      }),
    )
    .output(
      type({
        list: type(
          type({
            omnichannel_subscription_item_scheduled_change:
              OmnichannelSubscriptionItemScheduledChangeSchema.describe(
                'Resource object representing omnichannel_subscription_item_scheduled_change',
              ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
