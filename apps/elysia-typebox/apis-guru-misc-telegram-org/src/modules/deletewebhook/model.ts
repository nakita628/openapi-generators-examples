import { t, type UnwrapSchema } from 'elysia'

export const DeletewebhookModel = {
  postDeleteWebhookBody: t.Object({
    drop_pending_updates: t.Optional(
      t.Boolean({ description: 'Pass *True* to drop all pending updates' }),
    ),
  }),
  postDeleteWebhookResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type DeletewebhookModel = {
  [k in keyof typeof DeletewebhookModel]: UnwrapSchema<(typeof DeletewebhookModel)[k]>
}
