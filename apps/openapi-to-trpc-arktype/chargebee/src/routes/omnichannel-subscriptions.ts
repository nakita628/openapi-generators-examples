import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OmnichannelSubscriptionSchema, OmnichannelTransactionSchema } from '../components'

const t = initTRPC.create()

export const omnichannelSubscriptionsRouter = t.router({
  postOmnichannelSubscriptionsOmnichannelSubscriptionIdMove: t.procedure
    .input(type({ 'omnichannel-subscription-id': 'string' }))
    .output(
      type({
        omnichannel_subscription: OmnichannelSubscriptionSchema.describe(
          'Resource object representing Omnichannel subscription\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOmnichannelSubscriptionsOmnichannelSubscriptionId: t.procedure
    .input(type({ 'omnichannel-subscription-id': 'string' }))
    .output(
      type({
        omnichannel_subscription: OmnichannelSubscriptionSchema.describe(
          'Resource object representing Omnichannel subscription\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOmnichannelSubscriptionsOmnichannelSubscriptionIdOmnichannelTransactions: t.procedure
    .input(
      type({
        'omnichannel-subscription-id': 'string',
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
            omnichannel_transaction: OmnichannelTransactionSchema.describe(
              'Resource object representing omnichannel_transaction',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOmnichannelSubscriptions: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'source?': type({
          'is?': type(
            "'apple_app_store' | 'google_play_store' | 'roku' | 'amazon_app_store'",
          ).describe(
            '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
          ),
          'is_not?': type(
            "'apple_app_store' | 'google_play_store' | 'roku' | 'amazon_app_store'",
          ).describe(
            '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
          ),
          'in?': type(
            "'apple_app_store' | 'google_play_store' | 'roku' | 'amazon_app_store'",
          ).describe(
            '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
          ),
          'not_in?': type(
            "'apple_app_store' | 'google_play_store' | 'roku' | 'amazon_app_store'",
          ).describe(
            '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
          ),
        }),
        'customer_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'id_at_source?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'updated_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
        }),
        'purchased_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
        }),
        'sort_by?': type({
          'asc?': "'created_at' | 'updated_at'",
          'desc?': "'created_at' | 'updated_at'",
          '+': 'delete',
        }),
        'omnichannel_subscription_item?': type({
          'status?': type({
            'is?': type(
              "'active' | 'expired' | 'cancelled' | 'in_dunning' | 'in_grace_period' | 'paused'",
            ).describe(
              '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
            ),
            'is_not?': type(
              "'active' | 'expired' | 'cancelled' | 'in_dunning' | 'in_grace_period' | 'paused'",
            ).describe(
              '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
            ),
            'in?': type(
              "'active' | 'expired' | 'cancelled' | 'in_dunning' | 'in_grace_period' | 'paused'",
            ).describe(
              '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
            ),
            'not_in?': type(
              "'active' | 'expired' | 'cancelled' | 'in_dunning' | 'in_grace_period' | 'paused'",
            ).describe(
              '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
            ),
          }).describe(
            "Status of the `omnichannel_subscription_item`.\n[Learn more](omnichannel_statuses)\nabout status and their mapping with the store's status.\n",
          ),
          'item_id_at_source?': type({
            'is?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'is_not?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'starts_with?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }).describe(
            'Product ID in the [`source`](omnichannel_subscriptions#omnichannel_subscription_source).\n',
          ),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            omnichannel_subscription: OmnichannelSubscriptionSchema.describe(
              'Resource object representing omnichannel_subscription',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
