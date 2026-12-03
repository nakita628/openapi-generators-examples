import { t, type UnwrapSchema } from 'elysia'
import { A2CDateTimeSchema } from '../../components/schemas'

export const AccountFailedWebhooksJsonModel = {
  AccountFailedWebhooksQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    ids: t.Optional(t.String()),
  }),
  AccountFailedWebhooksResponse200: t.Object({
    result: t.Optional(
      t.Object({
        all_failed_webhook: t.Optional(t.String()),
        webhook: t.Optional(
          t.Array(
            t.Object({
              entity_id: t.Optional(t.String()),
              time: t.Optional(A2CDateTimeSchema),
              webhook_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        ),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AccountFailedWebhooksJsonModel = {
  [k in keyof typeof AccountFailedWebhooksJsonModel]: UnwrapSchema<
    (typeof AccountFailedWebhooksJsonModel)[k]
  >
}
