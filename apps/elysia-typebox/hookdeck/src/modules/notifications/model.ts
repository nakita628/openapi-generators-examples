import { t, type UnwrapSchema } from 'elysia'
import { TopicsValueSchema } from '../../components/schemas'

export const NotificationsModel = {
  toggleWebhookNotificationsBody: t.Object(
    {
      enabled: t.Optional(
        t.Boolean({ description: 'Enable or disable webhook notifications on the project' }),
      ),
      topics: t.Optional(
        t.Array(TopicsValueSchema, { description: 'List of topics to send notifications for' }),
      ),
      source_id: t.Optional(
        t.String({ description: 'The Hookdeck Source to send the webhook to' }),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
