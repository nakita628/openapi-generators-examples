import { t, type UnwrapSchema } from 'elysia'

export const NotificationsModel = {
  markNotificationsAsReadBody: t.Object({
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '(optional) Leave off to mark all notifications as\nread',
      }),
    ),
  }),
  markNotificationsAsReadResponse200: t.Object({ success: t.Optional(t.String()) }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
