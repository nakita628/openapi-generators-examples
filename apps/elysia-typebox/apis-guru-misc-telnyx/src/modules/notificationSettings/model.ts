import { t, type UnwrapSchema } from 'elysia'
import { NotificationSettingSchema, PaginationMetaSchema } from '../../components/schemas'

export const NotificationSettingsModel = {
  listNotificationSettingsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[notification_profile_id][eq]': t.Optional(
      t.String({ example: '12455643-3cf1-4683-ad23-1cd32f7d5e0a' }),
    ),
    'filter[notification_channel][eq]': t.Optional(
      t.String({ example: '12455643-3cf1-4683-ad23-1cd32f7d5e0a' }),
    ),
    'filter[notification_event_condition_id][eq]': t.Optional(
      t.String({ example: '12455643-3cf1-4683-ad23-1cd32f7d5e0a' }),
    ),
    'filter[associated_record_type][eq]': t.Optional(
      t.UnionEnum(['account', 'phone_number'], { example: 'phone_number', default: undefined }),
    ),
    'filter[status][eq]': t.Optional(
      t.UnionEnum(
        [
          'enabled',
          'enable-received',
          'enable-pending',
          'enable-submtited',
          'delete-received',
          'delete-pending',
          'delete-submitted',
          'deleted',
        ],
        { example: 'enable-received', default: undefined },
      ),
    ),
  }),
  listNotificationSettingsResponse200: t.Object({
    data: t.Optional(t.Array(NotificationSettingSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  createNotificationSettingResponse200: t.Object({ data: t.Optional(NotificationSettingSchema) }),
  createNotificationSettingResponse201: t.Object({ data: t.Optional(NotificationSettingSchema) }),
  retrieveNotificationSettingParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  retrieveNotificationSettingResponse200: t.Object({ data: t.Optional(NotificationSettingSchema) }),
  deleteNotificationSettingParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteNotificationSettingResponse200: t.Object({ data: t.Optional(NotificationSettingSchema) }),
  deleteNotificationSettingResponse201: t.Object({ data: t.Optional(NotificationSettingSchema) }),
} as const

export type NotificationSettingsModel = {
  [k in keyof typeof NotificationSettingsModel]: UnwrapSchema<(typeof NotificationSettingsModel)[k]>
}
