import { t, type UnwrapSchema } from 'elysia'
import { WebhookInfoSchema } from '../../components/schemas'

export const WebhooksModel = {
  getWebhooksQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getWebhooksResponse200: t.Array(WebhookInfoSchema),
  postWebhooksResponse201: t.String(),
  GetWebhookByIdParams: t.Object({ webhookId: t.String() }),
  GetWebhookByIdResponse200: t.String(),
  putWebhooksByWebhookIdParams: t.Object({ webhookId: t.String() }),
  deleteWebhooksByWebhookIdParams: t.Object({ webhookId: t.String() }),
  postWebhooksByWebhookIdDisableParams: t.Object({ webhookId: t.String() }),
  postWebhooksByWebhookIdEnableParams: t.Object({ webhookId: t.String() }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
