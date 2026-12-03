import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  addWebhooksQuery: t.Object({ key: t.String(), token: t.String() }),
  updateWebhooksQuery: t.Object({ key: t.String(), token: t.String() }),
  getWebhooksByIdWebhookParams: t.Object({ idWebhook: t.String() }),
  getWebhooksByIdWebhookQuery: t.Object({ key: t.String(), token: t.String() }),
  updateWebhooksByIdWebhookParams: t.Object({ idWebhook: t.String() }),
  updateWebhooksByIdWebhookQuery: t.Object({ key: t.String(), token: t.String() }),
  deleteWebhooksByIdWebhookParams: t.Object({ idWebhook: t.String() }),
  deleteWebhooksByIdWebhookQuery: t.Object({ key: t.String(), token: t.String() }),
  updateWebhooksActiveByIdWebhookParams: t.Object({ idWebhook: t.String() }),
  updateWebhooksActiveByIdWebhookQuery: t.Object({ key: t.String(), token: t.String() }),
  updateWebhooksCallbackURLByIdWebhookParams: t.Object({ idWebhook: t.String() }),
  updateWebhooksCallbackURLByIdWebhookQuery: t.Object({ key: t.String(), token: t.String() }),
  updateWebhooksDescriptionByIdWebhookParams: t.Object({ idWebhook: t.String() }),
  updateWebhooksDescriptionByIdWebhookQuery: t.Object({ key: t.String(), token: t.String() }),
  updateWebhooksIdModelByIdWebhookParams: t.Object({ idWebhook: t.String() }),
  updateWebhooksIdModelByIdWebhookQuery: t.Object({ key: t.String(), token: t.String() }),
  getWebhooksByIdWebhookByFieldParams: t.Object({ idWebhook: t.String(), field: t.String() }),
  getWebhooksByIdWebhookByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
