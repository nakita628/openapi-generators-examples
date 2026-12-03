import { t, type UnwrapSchema } from 'elysia'

export const NotificationsJsonModel = {
  getNotificationsResponse200: t.Object({
    notifications: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          notification_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          read: t.Optional(t.Boolean()),
          created_at: t.Optional(t.String()),
          post_number: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
          topic_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
          slug: t.Optional(t.Union([t.String(), t.Null()])),
          data: t.Optional(
            t.Object({
              badge_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              badge_name: t.Optional(t.String()),
              badge_slug: t.Optional(t.String()),
              badge_title: t.Optional(t.Boolean()),
              username: t.Optional(t.String()),
            }),
          ),
        }),
      ),
    ),
    total_rows_notifications: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    seen_notification_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    load_more_notifications: t.Optional(t.String()),
  }),
} as const

export type NotificationsJsonModel = {
  [k in keyof typeof NotificationsJsonModel]: UnwrapSchema<(typeof NotificationsJsonModel)[k]>
}
