import { t, type UnwrapSchema } from 'elysia'
import { NotificationSchema, NotificationTypeSchema } from '../../components/schemas'

export const NotificationsModel = {
  getNotificationsQuery: t.Object({
    all: t.Optional(t.Boolean()),
    userId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    groupId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    refresh: t.Optional(t.Boolean()),
  }),
  getNotificationsResponse200: t.Array(NotificationSchema),
  getNotificationsTypesResponse200: t.Array(NotificationTypeSchema),
  putNotificationsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteNotificationsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
