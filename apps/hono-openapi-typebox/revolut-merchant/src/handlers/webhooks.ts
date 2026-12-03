import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WebhookOrderEventSchema,
  WebhookSubscriptionEventSchema,
  WebhookPayoutEventSchema,
  WebhookDisputeEventSchema,
  WebhookDisbursementEventSchema,
  WebhookDisbursementRefundEventSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    toStandardSchemaV1(
      Type.Object({
        'revolut-request-timestamp': Type.String(),
        'revolut-signature': Type.String(),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Union([
        Type.Intersect([
          WebhookOrderEventSchema,
          Type.Object({ event: Type.Literal('Order or payment event') }),
        ]),
        Type.Intersect([
          WebhookSubscriptionEventSchema,
          Type.Object({ event: Type.Literal('Subscription') }),
        ]),
        Type.Intersect([
          WebhookPayoutEventSchema,
          Type.Object({ event: Type.Literal('Payout event') }),
        ]),
        Type.Intersect([
          WebhookDisputeEventSchema,
          Type.Object({ event: Type.Literal('Dispute event') }),
        ]),
        Type.Intersect([
          WebhookDisbursementEventSchema,
          Type.Object({ event: Type.Literal('Disbursement event') }),
        ]),
        Type.Intersect([
          WebhookDisbursementRefundEventSchema,
          Type.Object({ event: Type.Literal('Disbursement refund event') }),
        ]),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
