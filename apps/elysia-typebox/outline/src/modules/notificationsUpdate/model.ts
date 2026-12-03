import { t, type UnwrapSchema } from 'elysia'
import { NotificationSchema, PolicySchema } from '../../components/schemas'

export const NotificationsUpdateModel = {
  notificationsUpdateBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the notification.' }),
    viewedAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date and time the notification was viewed, or `null` to mark it unviewed.',
        }),
        t.Null(),
      ]),
    ),
    archivedAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date and time the notification was archived, or `null` to unarchive it.',
        }),
        t.Null(),
      ]),
    ),
  }),
  notificationsUpdateResponse200: t.Object({
    data: t.Optional(NotificationSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  notificationsUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type NotificationsUpdateModel = {
  [k in keyof typeof NotificationsUpdateModel]: UnwrapSchema<(typeof NotificationsUpdateModel)[k]>
}
