import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  getWebhooksQuery: t.Object({
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getWebhooksByWebhookIdParams: t.Object({ webhookId: t.String() }),
  deleteWebhooksByWebhookIdParams: t.Object({ webhookId: t.String() }),
  getWebhooksByWebhookIdLogsParams: t.Object({ webhookId: t.String() }),
  getWebhooksByWebhookIdLogsQuery: t.Object({
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postWebhooksByWebhookIdPingParams: t.Object({ webhookId: t.String() }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
