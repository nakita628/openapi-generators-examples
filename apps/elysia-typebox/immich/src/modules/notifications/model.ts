import { t, type UnwrapSchema } from 'elysia'
import { NotificationDtoSchema } from '../../components/schemas'

export const NotificationsModel = {
  getNotificationsQuery: t.Object({
    id: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    level: t.Optional(
      t.UnionEnum(['success', 'error', 'warning', 'info'], {
        description: 'Notification level',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'JobFailed',
          'BackupFailed',
          'SystemMessage',
          'AlbumInvite',
          'AlbumUpdate',
          'ClusterGroupRequest',
          'Custom',
        ],
        { description: 'Notification type', default: undefined },
      ),
    ),
    unread: t.Optional(t.Boolean()),
  }),
  getNotificationsResponse200: t.Array(NotificationDtoSchema),
  getNotificationParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  updateNotificationParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  deleteNotificationParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
