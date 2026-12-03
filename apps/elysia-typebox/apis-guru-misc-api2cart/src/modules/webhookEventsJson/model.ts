import { t, type UnwrapSchema } from 'elysia'

export const WebhookEventsJsonModel = {
  WebhookEventsResponse200: t.Object({
    result: t.Optional(
      t.Object({
        events: t.Optional(
          t.Array(
            t.Object({
              action: t.Optional(t.String()),
              entity: t.Optional(t.String()),
              webhook_name: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type WebhookEventsJsonModel = {
  [k in keyof typeof WebhookEventsJsonModel]: UnwrapSchema<(typeof WebhookEventsJsonModel)[k]>
}
