import { t, type UnwrapSchema } from 'elysia'

export const NotificationsModel = {
  getNotificationsEmailhooksByOwnerIdParams: t.Object({ ownerId: t.String() }),
  postNotificationsEmailhooksByOwnerIdParams: t.Object({ ownerId: t.String() }),
  putNotificationsEmailhooksByOwnerIdIdParams: t.Object({ ownerId: t.String() }),
  deleteNotificationsEmailhooksByOwnerIdIdParams: t.Object({ ownerId: t.String() }),
  getNotificationsWebhooksByOwnerIdParams: t.Object({ ownerId: t.String() }),
  postNotificationsWebhooksByOwnerIdParams: t.Object({ ownerId: t.String() }),
  putNotificationsWebhooksByOwnerIdIdParams: t.Object({ ownerId: t.String() }),
  deleteNotificationsWebhooksByOwnerIdIdParams: t.Object({ ownerId: t.String() }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
