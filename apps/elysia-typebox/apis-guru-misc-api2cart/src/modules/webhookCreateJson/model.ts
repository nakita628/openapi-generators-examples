import { t, type UnwrapSchema } from 'elysia'

export const WebhookCreateJsonModel = {
  WebhookCreateQuery: t.Object({
    entity: t.String(),
    action: t.String(),
    callback: t.Optional(t.String()),
    label: t.Optional(t.String()),
    fields: t.Optional(t.String({ default: 'force_all' })),
    active: t.Optional(t.Boolean({ default: true })),
    store_id: t.Optional(t.String()),
  }),
  WebhookCreateResponse200: t.Object({
    result: t.Optional(t.Object({ id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type WebhookCreateJsonModel = {
  [k in keyof typeof WebhookCreateJsonModel]: UnwrapSchema<(typeof WebhookCreateJsonModel)[k]>
}
