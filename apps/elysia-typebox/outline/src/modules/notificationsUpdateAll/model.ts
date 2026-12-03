import { t, type UnwrapSchema } from 'elysia'

export const NotificationsUpdateAllModel = {
  notificationsUpdateAllBody: t.Object({
    viewedAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
        }),
        t.Null(),
      ]),
    ),
    archivedAt: t.Optional(
      t.Union([
        t.Date({
          description: 'The date and time to archive notifications, or `null` to unarchive them.',
        }),
        t.Null(),
      ]),
    ),
  }),
  notificationsUpdateAllResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
  }),
  notificationsUpdateAllResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type NotificationsUpdateAllModel = {
  [k in keyof typeof NotificationsUpdateAllModel]: UnwrapSchema<
    (typeof NotificationsUpdateAllModel)[k]
  >
}
