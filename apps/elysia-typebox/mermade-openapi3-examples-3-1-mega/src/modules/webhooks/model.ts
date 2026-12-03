import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  postWebhooksMyWebhookBody: t.Object({
    type: t.Optional(t.String()),
    int: t.Optional(t.Integer({ exclusiveMinimum: 0, exclusiveMaximum: 100 })),
    none: t.Optional(t.Null()),
    arr: t.Optional(t.Array(t.Unknown())),
    either: t.Optional(t.Union([t.String(), t.Null()])),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
