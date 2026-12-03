import { Elysia, t } from 'elysia'
import {
  CollectionResponseIpRangeNoPagingSchema,
  CollectionResponseWebhookSubscriptionNoPagingSchema,
  IpRangeSchema,
  WebhookSubscriptionSchema,
  WebhookSubscriptionRequestSchema,
} from '../../components/schemas'
import { MetaModel } from './model'

export const meta = new Elysia()
  .model({
    CollectionResponseIpRangeNoPaging: CollectionResponseIpRangeNoPagingSchema,
    CollectionResponseWebhookSubscriptionNoPaging:
      CollectionResponseWebhookSubscriptionNoPagingSchema,
    IpRange: IpRangeSchema,
    WebhookSubscription: WebhookSubscriptionSchema,
    WebhookSubscriptionRequest: WebhookSubscriptionRequestSchema,
  })
  .get('/meta/network-origins/2026-09/ip-ranges', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetaModel.getMetaNetworkOrigins202609IpRangesMetaNetworkOrigins202609BetaIpRangesQuery,
    response: { 200: 'CollectionResponseIpRangeNoPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve IP Ranges',
      description:
        'Retrieve the list of IP ranges associated with different services and directions. This endpoint can be used to obtain IP range information for specific services such as EMAIL, API, DNS, WEB_SCRAPING, and TEST_SERVICE. The results can be filtered by the direction of network traffic, either INGRESS or EGRESS.',
      operationId:
        'get-/meta/network-origins/2026-09/ip-ranges_/meta/network-origins/2026-09-beta/ip-ranges',
    },
  })
  .get('/meta/network-origins/2026-09/ip-ranges/simple', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      MetaModel.getMetaNetworkOrigins202609IpRangesSimpleMetaNetworkOrigins202609BetaIpRangesSimpleQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve IP Ranges',
      description:
        'Retrieve a simplified list of IP ranges associated with specific network origins in the HubSpot system. This endpoint allows filtering by direction and service type, making it useful for understanding network configurations and managing access controls.',
      operationId:
        'get-/meta/network-origins/2026-09/ip-ranges/simple_/meta/network-origins/2026-09-beta/ip-ranges/simple',
    },
  })
  .get('/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      MetaModel.getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdMetaNetworkOrigins202609BetaIpRangesWebhookSubscriptionsAppIdParams,
    response: { 200: 'CollectionResponseWebhookSubscriptionNoPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve subscriptions',
      description:
        'Retrieve the list of webhook subscriptions for a specific app identified by the appId. This endpoint returns the webhook subscription details associated with the provided appId, allowing you to manage and monitor webhook integrations effectively.',
      operationId:
        'get-/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}_/meta/network-origins/2026-09-beta/ip-ranges/webhook-subscriptions/{appId}',
      security: [
        { oauth2: ['origins.ip_ranges.webhook.read'] },
        { oauth2: ['origins.ip_ranges.webhook.write'] },
      ],
    },
  })
  .post(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        MetaModel.postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdMetaNetworkOrigins202609BetaIpRangesWebhookSubscriptionsAppIdParams,
      body: 'WebhookSubscriptionRequest',
      response: { 201: 'WebhookSubscription', default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Create webhook subscription',
        description:
          'Create a new webhook subscription for the specified app in your HubSpot account. This endpoint requires a valid webhook URL in the request body. Upon successful creation, the response includes the details of the new subscription along with a URL to access it.',
        operationId:
          'post-/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}_/meta/network-origins/2026-09-beta/ip-ranges/webhook-subscriptions/{appId}',
        security: [{ oauth2: ['origins.ip_ranges.webhook.write'] }],
      },
    },
  )
  .delete(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId/:subscription-id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        MetaModel.deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdMetaNetworkOrigins202609BetaIpRangesWebhookSubscriptionsAppIdSubscriptionIdParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Delete subscription',
        description:
          'Remove a specific webhook subscription for a given app. This operation is useful when you want to stop receiving webhook events for a particular subscription. The endpoint requires authentication and the subscription ID to identify which subscription to delete.',
        operationId:
          'delete-/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}/{subscription-id}_/meta/network-origins/2026-09-beta/ip-ranges/webhook-subscriptions/{appId}/{subscription-id}',
        security: [{ oauth2: ['origins.ip_ranges.webhook.write'] }],
      },
    },
  )
  .post(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId/:subscription-id/test',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        MetaModel.postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTestMetaNetworkOrigins202609BetaIpRangesWebhookSubscriptionsAppIdSubscriptionIdTestParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Advanced'],
        summary: 'Test webhook subscription',
        description:
          'Trigger a test for a specific webhook subscription identified by the subscription ID. This endpoint is useful for verifying the configuration and functionality of webhook subscriptions in your application.',
        operationId:
          'post-/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/{appId}/{subscription-id}/test_/meta/network-origins/2026-09-beta/ip-ranges/webhook-subscriptions/{appId}/{subscription-id}/test',
        security: [{ oauth2: ['origins.ip_ranges.webhook.write'] }],
      },
    },
  )
