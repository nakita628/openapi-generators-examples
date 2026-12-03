import { t, type UnwrapSchema } from 'elysia'

export const MetaModel = {
  getMetaNetworkOrigins202609IpRangesMetaNetworkOrigins202609BetaIpRangesQuery: t.Object({
    direction: t.Optional(
      t.Array(t.UnionEnum(['INGRESS', 'EGRESS'], { example: null, default: undefined }), {
        example: null,
      }),
    ),
    service: t.Optional(
      t.Array(
        t.UnionEnum(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'], {
          example: null,
          default: undefined,
        }),
        { example: null },
      ),
    ),
  }),
  getMetaNetworkOrigins202609IpRangesSimpleMetaNetworkOrigins202609BetaIpRangesSimpleQuery:
    t.Object({
      direction: t.Optional(
        t.Array(t.UnionEnum(['INGRESS', 'EGRESS'], { example: null, default: undefined }), {
          example: null,
        }),
      ),
      service: t.Optional(
        t.Array(
          t.UnionEnum(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'], {
            example: null,
            default: undefined,
          }),
          { example: null },
        ),
      ),
    }),
  getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdMetaNetworkOrigins202609BetaIpRangesWebhookSubscriptionsAppIdParams:
    t.Object({ appId: t.String({ pattern: '.+', example: null }) }),
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdMetaNetworkOrigins202609BetaIpRangesWebhookSubscriptionsAppIdParams:
    t.Object({ appId: t.String({ pattern: '.+', example: null }) }),
  deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdMetaNetworkOrigins202609BetaIpRangesWebhookSubscriptionsAppIdSubscriptionIdParams:
    t.Object({
      appId: t.String({ pattern: '.+', example: null }),
      'subscription-id': t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTestMetaNetworkOrigins202609BetaIpRangesWebhookSubscriptionsAppIdSubscriptionIdTestParams:
    t.Object({
      appId: t.String({ pattern: '.+', example: null }),
      'subscription-id': t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
} as const

export type MetaModel = { [k in keyof typeof MetaModel]: UnwrapSchema<(typeof MetaModel)[k]> }
