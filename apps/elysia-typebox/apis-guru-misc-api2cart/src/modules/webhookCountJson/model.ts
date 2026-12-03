import { t, type UnwrapSchema } from 'elysia'

export const WebhookCountJsonModel = {
  WebhookCountQuery: t.Object({
    entity: t.Optional(t.String()),
    action: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
  }),
  WebhookCountResponse200: t.Object({
    result: t.Optional(
      t.Object({ webhook_count: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type WebhookCountJsonModel = {
  [k in keyof typeof WebhookCountJsonModel]: UnwrapSchema<(typeof WebhookCountJsonModel)[k]>
}
