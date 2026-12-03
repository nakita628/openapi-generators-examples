import { t, type UnwrapSchema } from 'elysia'
import { SubscriptionsSchema } from '../../components/schemas'

export const WebhooksModel = {
  getWebhookParams: t.Object({ endpointId: t.String() }),
  deleteWebhookParams: t.Object({ endpointId: t.String() }),
  updateWebhookParams: t.Object({ endpointId: t.String() }),
  updateWebhookBody: t.Object({ subscriptions: t.Optional(SubscriptionsSchema) }),
  testWebhookParams: t.Object({ endpointId: t.String() }),
  rotateWebhookSecretParams: t.Object({ endpointId: t.String() }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
