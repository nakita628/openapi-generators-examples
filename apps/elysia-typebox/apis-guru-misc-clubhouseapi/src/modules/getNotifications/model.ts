import { t, type UnwrapSchema } from 'elysia'

export const GetNotificationsModel = {
  getGet_notificationsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type GetNotificationsModel = {
  [k in keyof typeof GetNotificationsModel]: UnwrapSchema<(typeof GetNotificationsModel)[k]>
}
