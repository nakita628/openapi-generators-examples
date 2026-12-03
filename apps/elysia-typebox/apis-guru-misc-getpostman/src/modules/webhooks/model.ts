import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  createWebhookQuery: t.Object({
    workspace: t.Optional(t.String({ example: '{{workspace_id}}' })),
  }),
  createWebhookBody: t.Object({
    webhook: t.Optional(
      t.Object({
        collection: t.Optional(t.String({ example: '{{collection_id}}' })),
        name: t.Optional(t.String({ example: '{{webhook_name}}' })),
      }),
    ),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
