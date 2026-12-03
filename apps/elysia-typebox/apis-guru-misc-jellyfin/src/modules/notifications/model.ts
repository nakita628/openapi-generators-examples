import { t, type UnwrapSchema } from 'elysia'
import { NameIdPairSchema, NotificationTypeInfoSchema } from '../../components/schemas'

export const NotificationsModel = {
  CreateAdminNotificationQuery: t.Object({
    url: t.Optional(t.Union([t.String({ description: 'The URL of the notification.' }), t.Null()])),
    level: t.Optional(t.UnionEnum(['Normal', 'Warning', 'Error'], { default: undefined })),
    name: t.Optional(
      t.Union([t.String({ description: 'The name of the notification.', default: '' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([
        t.String({ description: 'The description of the notification.', default: '' }),
        t.Null(),
      ]),
    ),
  }),
  GetNotificationServicesResponse200: t.Array(NameIdPairSchema),
  GetNotificationTypesResponse200: t.Array(NotificationTypeInfoSchema),
  GetNotificationsParams: t.Object({ userId: t.String() }),
  SetReadParams: t.Object({ userId: t.String() }),
  GetNotificationsSummaryParams: t.Object({ userId: t.String() }),
  SetUnreadParams: t.Object({ userId: t.String() }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
