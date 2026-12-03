import { t, type UnwrapSchema } from 'elysia'
import { NotificationProfileSchema, PaginationMetaSchema } from '../../components/schemas'

export const NotificationProfilesModel = {
  findNotificationsProfilesQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  findNotificationsProfilesResponse200: t.Object({
    data: t.Optional(t.Array(NotificationProfileSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  createNotificationProfileResponse200: t.Object({ data: t.Optional(NotificationProfileSchema) }),
  retrieveNotificationProfileParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  retrieveNotificationProfileResponse200: t.Object({ data: t.Optional(NotificationProfileSchema) }),
  deleteNotificationProfileParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteNotificationProfileResponse200: t.Object({ data: t.Optional(NotificationProfileSchema) }),
  updateNotificationProfileParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateNotificationProfileResponse200: t.Object({ data: t.Optional(NotificationProfileSchema) }),
} as const

export type NotificationProfilesModel = {
  [k in keyof typeof NotificationProfilesModel]: UnwrapSchema<(typeof NotificationProfilesModel)[k]>
}
