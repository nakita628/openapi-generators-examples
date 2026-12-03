import { t, type UnwrapSchema } from 'elysia'
import {
  MetaSchema,
  NotificationSettingSchema,
  PaginatedMetaSchema,
} from '../../components/schemas'

export const NotificationSettingsModel = {
  listNotificationSettingsQuery: t.Object({
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 200 })),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    active: t.Optional(t.Boolean()),
    traffic_source: t.Optional(
      t.UnionEnum(['platform', 'simulation', 'all'], {
        description:
          'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
        default: undefined,
      }),
    ),
  }),
  listNotificationSettingsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listNotificationSettingsResponse200: t.Object({
    data: t.Array(NotificationSettingSchema),
    meta: PaginatedMetaSchema,
  }),
  createNotificationSettingResponse201: t.Object({
    data: NotificationSettingSchema,
    meta: MetaSchema,
  }),
  getNotificationSettingParams: t.Object({ notification_setting_id: t.String() }),
  getNotificationSettingResponse200: t.Object({
    data: NotificationSettingSchema,
    meta: MetaSchema,
  }),
  deleteNotificationSettingParams: t.Object({ notification_setting_id: t.String() }),
  updateNotificationSettingParams: t.Object({ notification_setting_id: t.String() }),
  updateNotificationSettingResponse200: t.Object({
    data: NotificationSettingSchema,
    meta: MetaSchema,
  }),
} as const

export type NotificationSettingsModel = {
  [k in keyof typeof NotificationSettingsModel]: UnwrapSchema<(typeof NotificationSettingsModel)[k]>
}
