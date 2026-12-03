import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  SubscribedAppSchema,
  SubscribedAppsResponseSchema,
  SubscriptionRequestSchema,
  SubscriptionResponseSchema,
} from '../../components/schemas'
import { SubscribedAppsModel } from './model'

export const subscribedApps = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    SubscribedApp: SubscribedAppSchema,
    SubscribedAppsResponse: SubscribedAppsResponseSchema,
    SubscriptionRequest: SubscriptionRequestSchema,
    SubscriptionResponse: SubscriptionResponseSchema,
  })
  .get('/:Version/:WABA-ID/subscribed_apps', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SubscribedAppsModel.getAllSubscriptionsForAWabaParams,
    query: SubscribedAppsModel.getAllSubscriptionsForAWabaQuery,
    headers: SubscribedAppsModel.getAllSubscriptionsForAWabaHeaders,
    response: {
      200: 'SubscribedAppsResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Webhook Subscriptions'],
      summary: 'Get All Subscriptions for a WABA',
      description:
        'Retrieve a list of all applications currently subscribed to webhook events\nfor the specified WhatsApp Business Account.\n\n\n**Use Cases:**\n- Monitor which apps are subscribed to WABA webhook events\n- Audit subscription configurations and permissions\n- Verify subscription status before making changes\n- Retrieve subscription details for troubleshooting\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nSubscription data can be cached for short periods, but may change when apps\nsubscribe or unsubscribe. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getAllSubscriptionsForAWaba',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:WABA-ID/subscribed_apps', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SubscribedAppsModel.subscribeToWabaWebhooksParams,
    headers: SubscribedAppsModel.subscribeToWabaWebhooksHeaders,
    body: 'SubscriptionRequest',
    response: {
      200: 'SubscriptionResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Webhook Subscriptions'],
      summary: 'Subscribe to WABA Webhooks',
      description:
        'Subscribe your application to webhook events for the specified WhatsApp Business Account.\nThis enables your app to receive real-time notifications for events such as message\ndeliveries, status updates, and other WABA activities.\n\n\n**Use Cases:**\n- Enable webhook notifications for your app\n- Configure custom callback URLs for webhook delivery\n- Set up webhook verification tokens for security\n- Override default app webhook settings for specific WABAs\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Subscription operations may have additional\nthrottling to prevent abuse.\n\n\n**Security:**\nAlways use HTTPS endpoints for webhook callbacks. Verify webhook authenticity\nusing the provided verification tokens and signature validation.\n',
      operationId: 'subscribeToWabaWebhooks',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:Version/:WABA-ID/subscribed_apps', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscribedAppsModel.unsubscribeFromWabaWebhooksParams,
    headers: SubscribedAppsModel.unsubscribeFromWabaWebhooksHeaders,
    response: {
      200: 'SubscriptionResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Webhook Subscriptions'],
      summary: 'Unsubscribe from WABA Webhooks',
      description:
        'Unsubscribe your application from webhook events for the specified WhatsApp Business Account.\nThis will stop your app from receiving webhook notifications for this WABA.\n\n\n**Use Cases:**\n- Disable webhook notifications when no longer needed\n- Clean up subscriptions during app decommissioning\n- Temporarily disable webhooks for maintenance\n- Remove subscriptions for WABAs no longer managed by your app\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Unsubscription operations are typically\nprocessed immediately.\n\n\n**Important:**\nUnsubscribing will immediately stop all webhook deliveries for this WABA.\nEnsure your application can handle the cessation of webhook events gracefully.\n',
      operationId: 'unsubscribeFromWabaWebhooks',
      security: [{ bearerAuth: [] }],
    },
  })
