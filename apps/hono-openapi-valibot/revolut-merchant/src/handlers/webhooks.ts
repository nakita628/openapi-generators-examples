import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  WebhookOrderEventSchema,
  WebhookSubscriptionEventSchema,
  WebhookPayoutEventSchema,
  WebhookDisputeEventSchema,
  WebhookDisbursementEventSchema,
  WebhookDisbursementRefundEventSchema,
} from '../components'

export const webhooksHandler = new Hono().post(
  '/webhookEvent',
  describeRoute({
    summary: 'Webhook event',
    operationId: 'webhookEvent',
    description:
      'The following webhook event payload is sent as an HTTP POST request to the `url` registered via the [Create a webhook](https://developer.revolut.com/docs/api/merchant#create-webhook) operation.\n\nThe delivery of the webhook events happen asynchronously, based on the events you subscribed to.\n\nRefund orders can take up to 2 days to reach a final state. If you process refunds, keep handling webhook events for refund orders for at least that window after you create the refund.\n\n:::info\nFor more information, see: [Use webhooks to track order and payment lifecycle](https://developer.revolut.com/docs/guides/merchant/monitor-and-observe/webhooks/using-webhooks).\n:::\n\n### IP allowlisting\n\nTo ensure secure delivery of webhook events, please allowlist the following IP addresses from which the events originate:\n\n| Environment | Webhook IP addresses |\n|-------------|---------------------|\n| Production  | `35.246.21.235`, `34.89.70.170` |\n| Sandbox     | `35.242.130.242`, `35.242.162.241` |',
    responses: {
      '204': {
        description:
          'If the webhook event was delivered successfully, we recommend to respond with a `204` code.\n\n:::note\nYou can respond to and acknowledge the delivery of a webhook event by any HTTP response code between `200-399`.\n:::',
      },
      '4XX': {
        description:
          'If the webhook event delivery times out or the delivery of the events fails, you can respond with any HTTP `4XX` code. In this case, Revolut will retry sending the webhook event 3 more times, each with a 10-minute delay.',
      },
    },
    tags: ['Webhooks'],
  }),
  validator(
    'header',
    v.object({ 'revolut-request-timestamp': v.string(), 'revolut-signature': v.string() }),
  ),
  validator(
    'json',
    v.union([
      v.intersect([
        WebhookOrderEventSchema,
        v.object({ event: v.literal('Order or payment event') }),
      ]),
      v.intersect([WebhookSubscriptionEventSchema, v.object({ event: v.literal('Subscription') })]),
      v.intersect([WebhookPayoutEventSchema, v.object({ event: v.literal('Payout event') })]),
      v.intersect([WebhookDisputeEventSchema, v.object({ event: v.literal('Dispute event') })]),
      v.intersect([
        WebhookDisbursementEventSchema,
        v.object({ event: v.literal('Disbursement event') }),
      ]),
      v.intersect([
        WebhookDisbursementRefundEventSchema,
        v.object({ event: v.literal('Disbursement refund event') }),
      ]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
