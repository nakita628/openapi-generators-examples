import { t, type UnwrapSchema } from 'elysia'
import {
  WebhookDisbursementEventSchema,
  WebhookDisbursementRefundEventSchema,
  WebhookDisputeEventSchema,
  WebhookOrderEventSchema,
  WebhookPayoutEventSchema,
  WebhookSubscriptionEventSchema,
} from '../../components/schemas'

export const WebhooksModel = {
  webhookEventHeaders: t.Object({
    'revolut-request-timestamp': t.String(),
    'revolut-signature': t.String(),
  }),
  webhookEventBody: t.Union([
    WebhookOrderEventSchema,
    WebhookSubscriptionEventSchema,
    WebhookPayoutEventSchema,
    WebhookDisputeEventSchema,
    WebhookDisbursementEventSchema,
    WebhookDisbursementRefundEventSchema,
  ]),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
