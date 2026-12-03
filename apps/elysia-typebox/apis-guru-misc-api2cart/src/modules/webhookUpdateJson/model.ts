import { t, type UnwrapSchema } from 'elysia'

export const WebhookUpdateJsonModel = {
  WebhookUpdateQuery: t.Object({
    id: t.String(),
    callback: t.Optional(t.String()),
    label: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
  }),
  WebhookUpdateResponse200: t.Object({
    result: t.Optional(t.Object({ updated: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type WebhookUpdateJsonModel = {
  [k in keyof typeof WebhookUpdateJsonModel]: UnwrapSchema<(typeof WebhookUpdateJsonModel)[k]>
}
