import { t, type UnwrapSchema } from 'elysia'

export const WebhooksubscriptionsDeleteModel = {
  webhookSubscriptionsDeleteBody: t.Object({
    id: t.String({
      format: 'uuid',
      description: 'Unique identifier for the webhook subscription.',
    }),
  }),
  webhookSubscriptionsDeleteResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
  }),
  webhookSubscriptionsDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type WebhooksubscriptionsDeleteModel = {
  [k in keyof typeof WebhooksubscriptionsDeleteModel]: UnwrapSchema<
    (typeof WebhooksubscriptionsDeleteModel)[k]
  >
}
