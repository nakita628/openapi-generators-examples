import { t, type UnwrapSchema } from 'elysia'

export const NotificationsModel = {
  getNotificationsQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
  }),
  getNotificationsUnreadQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
  }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
