import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  postWebhooksBody: t.Form({
    bubbled: t.Optional(t.BooleanString({ default: false })),
    event: t.UnionEnum(
      [
        'conversation_message',
        'conversation_seen',
        'group_update',
        'group_message',
        'group_seen',
        'user_online',
        'user_update',
      ],
      { default: undefined },
    ),
    name: t.String(),
    object_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    uri: t.String(),
  }),
  deleteWebhooksByIDParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
