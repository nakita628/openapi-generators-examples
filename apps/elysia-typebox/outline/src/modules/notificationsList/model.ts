import { t, type UnwrapSchema } from 'elysia'
import { NotificationSchema, PaginationSchema, PolicySchema } from '../../components/schemas'

export const NotificationsListModel = {
  notificationsListBody: t.Intersect([
    PaginationSchema,
    t.Object({
      eventType: t.Optional(
        t.String({ description: 'Filter to notifications of a specific event type.' }),
      ),
      archived: t.Optional(
        t.Boolean({ description: 'When true, only archived notifications are returned.' }),
      ),
    }),
  ]),
  notificationsListResponse200: t.Object({
    data: t.Optional(t.Array(NotificationSchema)),
    pagination: t.Optional(PaginationSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  notificationsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type NotificationsListModel = {
  [k in keyof typeof NotificationsListModel]: UnwrapSchema<(typeof NotificationsListModel)[k]>
}
