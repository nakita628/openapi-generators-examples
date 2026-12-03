import { t, type UnwrapSchema } from 'elysia'
import { NotificationThreadSchema } from '../../components/schemas'

export const NotificationsModel = {
  notifyGetListQuery: t.Object({
    all: t.Optional(t.Boolean()),
    'status-types': t.Optional(t.Array(t.String())),
    'subject-type': t.Optional(
      t.Array(t.UnionEnum(['issue', 'pull', 'commit', 'repository'], { default: undefined })),
    ),
    since: t.Optional(t.Date()),
    before: t.Optional(t.Date()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  notifyGetListResponse200: t.Array(NotificationThreadSchema),
  notifyReadListQuery: t.Object({
    last_read_at: t.Optional(t.Date()),
    all: t.Optional(t.String()),
    'status-types': t.Optional(t.Array(t.String())),
    'to-status': t.Optional(t.String()),
  }),
  notifyReadListResponse205: t.Array(NotificationThreadSchema),
  notifyGetThreadParams: t.Object({ id: t.String() }),
  notifyReadThreadParams: t.Object({ id: t.String() }),
  notifyReadThreadQuery: t.Object({ 'to-status': t.Optional(t.String({ default: 'read' })) }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
