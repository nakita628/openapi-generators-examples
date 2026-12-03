import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OmnichannelOneTimeOrderSchema } from '../components'

const t = initTRPC.create()

export const omnichannelOneTimeOrdersRouter = t.router({
  getOmnichannelOneTimeOrders: t.procedure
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
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            omnichannel_one_time_order: OmnichannelOneTimeOrderSchema.describe(
              'Resource object representing omnichannel_one_time_order',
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
  getOmnichannelOneTimeOrdersOmnichannelOneTimeOrderId: t.procedure
    .input(type({ 'omnichannel-one-time-order-id': 'string' }))
    .output(
      type({
        omnichannel_one_time_order: OmnichannelOneTimeOrderSchema.describe(
          'Resource object representing omnichannel_one_time_order\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
