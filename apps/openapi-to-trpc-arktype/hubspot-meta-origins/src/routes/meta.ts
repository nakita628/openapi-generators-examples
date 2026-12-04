import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionResponseIpRangeNoPagingSchema,
  CollectionResponseWebhookSubscriptionNoPagingSchema,
  WebhookSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const metaRouter = t.router({
  getMetaNetworkOrigins202609IpRanges: t.procedure
    .input(
      type({
        'direction?': type("'INGRESS' | 'EGRESS'").array(),
        'service?': type("'EMAIL' | 'API' | 'DNS' | 'WEB_SCRAPING' | 'TEST_SERVICE'").array(),
      }),
    )
    .output(CollectionResponseIpRangeNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetaNetworkOrigins202609IpRangesSimple: t.procedure
    .input(
      type({
        'direction?': type("'INGRESS' | 'EGRESS'").array(),
        'service?': type("'EMAIL' | 'API' | 'DNS' | 'WEB_SCRAPING' | 'TEST_SERVICE'").array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(CollectionResponseWebhookSubscriptionNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        webhookUrl: type('string').describe(
          'The URL to which webhook events will be sent. This must be a valid URL in string format.',
        ),
      }),
    )
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subscription-id': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTest: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subscription-id': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
