import { Elysia, t } from 'elysia'
import {
  DisbursementReferenceSchema,
  WebhookCallbackEventSchema,
  WebhookDisbursementEventSchema,
  WebhookDisbursementRefundEventSchema,
  WebhookDisputeEventSchema,
  WebhookOrderEventSchema,
  WebhookPayoutEventSchema,
  WebhookSubscriptionEventSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    DisbursementReference: DisbursementReferenceSchema,
    WebhookCallbackEvent: WebhookCallbackEventSchema,
    WebhookDisbursementEvent: WebhookDisbursementEventSchema,
    WebhookDisbursementRefundEvent: WebhookDisbursementRefundEventSchema,
    WebhookDisputeEvent: WebhookDisputeEventSchema,
    WebhookOrderEvent: WebhookOrderEventSchema,
    WebhookPayoutEvent: WebhookPayoutEventSchema,
    WebhookSubscriptionEvent: WebhookSubscriptionEventSchema,
  })
  .post('/webhooks/webhookEvent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.webhookEventHeaders,
    body: WebhooksModel.webhookEventBody,
    response: { 204: t.Void(), '4XX': t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Webhook event',
      description:
        'The following webhook event payload is sent as an HTTP POST request to the `url` registered via the [Create a webhook](https://developer.revolut.com/docs/api/merchant#create-webhook) operation.\n\nThe delivery of the webhook events happen asynchronously, based on the events you subscribed to.\n\nRefund orders can take up to 2 days to reach a final state. If you process refunds, keep handling webhook events for refund orders for at least that window after you create the refund.\n\n:::info\nFor more information, see: [Use webhooks to track order and payment lifecycle](https://developer.revolut.com/docs/guides/merchant/monitor-and-observe/webhooks/using-webhooks).\n:::\n\n### IP allowlisting\n\nTo ensure secure delivery of webhook events, please allowlist the following IP addresses from which the events originate:\n\n| Environment | Webhook IP addresses |\n|-------------|---------------------|\n| Production  | `35.246.21.235`, `34.89.70.170` |\n| Sandbox     | `35.242.130.242`, `35.242.162.241` |',
      operationId: 'webhookEvent',
    },
  })
