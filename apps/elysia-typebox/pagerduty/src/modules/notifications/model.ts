import { t, type UnwrapSchema } from 'elysia'
import { NotificationSchema, PaginationSchema } from '../../components/schemas'

export const NotificationsModel = {
  listNotificationsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    time_zone: t.Optional(t.String()),
    since: t.Date(),
    until: t.Date(),
    filter: t.Optional(
      t.UnionEnum(
        ['sms_notification', 'email_notification', 'phone_notification', 'push_notification'],
        { default: undefined },
      ),
    ),
    'include[]': t.Optional(t.Literal('users')),
  }),
  listNotificationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listNotificationsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ notifications: t.Array(NotificationSchema) }),
  ]),
  listNotificationsResponse400: t.Unknown(),
  listNotificationsResponse401: t.Unknown(),
  listNotificationsResponse403: t.Unknown(),
  listNotificationsResponse429: t.Unknown(),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
