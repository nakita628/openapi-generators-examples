import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  LISTWebhooksQuery: t.Object({
    events: t.Optional(t.String()),
    currentPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 25 })),
  }),
  GETWebhookParams: t.Object({ webhookId: t.String() }),
  DELETEWebhookParams: t.Object({ webhookId: t.String() }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
