import { t, type UnwrapSchema } from 'elysia'

export const NotificationsModel = {
  get_vapid_pub_key_notifications_pubkey_getResponse200: t.Unknown(),
  register_notifications_notifications_register_postBody: t.Object({}, { title: 'Body' }),
  register_notifications_notifications_register_postResponse200: t.Unknown(),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
