import { t, type UnwrapSchema } from 'elysia'

export const WebhookDeleteJsonModel = {
  WebhookDeleteQuery: t.Object({ id: t.String() }),
  WebhookDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ deleted: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type WebhookDeleteJsonModel = {
  [k in keyof typeof WebhookDeleteJsonModel]: UnwrapSchema<(typeof WebhookDeleteJsonModel)[k]>
}
