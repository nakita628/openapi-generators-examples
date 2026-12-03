import { t, type UnwrapSchema } from 'elysia'
import {
  MetaSchema,
  NotificationSchema,
  NotificationLogSchema,
  NotificationReplaySchema,
  PaginatedMetaSchema,
} from '../../components/schemas'

export const NotificationsModel = {
  listNotificationsQuery: t.Object({
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    notification_setting_id: t.Optional(t.Array(t.String())),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    search: t.Optional(t.String({ maxLength: 100 })),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['delivered', 'failed', 'needs_retry', 'not_attempted'], {
          title: 'Status',
          default: undefined,
        }),
      ),
    ),
    filter: t.Optional(t.String()),
    to: t.Optional(t.String()),
    from: t.Optional(t.String()),
  }),
  listNotificationsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listNotificationsResponse200: t.Object({
    data: t.Array(NotificationSchema),
    meta: PaginatedMetaSchema,
  }),
  getNotificationParams: t.Object({ notification_id: t.String() }),
  getNotificationResponse200: t.Object({ data: NotificationSchema, meta: MetaSchema }),
  listNotificationLogsParams: t.Object({ notification_id: t.String() }),
  listNotificationLogsQuery: t.Object({
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
  }),
  listNotificationLogsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listNotificationLogsResponse200: t.Object({
    data: t.Array(NotificationLogSchema),
    meta: PaginatedMetaSchema,
  }),
  replayNotificationParams: t.Object({ notification_id: t.String() }),
  replayNotificationResponse202: t.Object({ data: NotificationReplaySchema, meta: MetaSchema }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
