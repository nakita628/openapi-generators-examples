import { t, type UnwrapSchema } from 'elysia'
import { NotificationEventSchema, PaginationMetaSchema } from '../../components/schemas'

export const NotificationEventsModel = {
  findNotificationsEventsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  findNotificationsEventsResponse200: t.Object({
    data: t.Optional(t.Array(NotificationEventSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
} as const

export type NotificationEventsModel = {
  [k in keyof typeof NotificationEventsModel]: UnwrapSchema<(typeof NotificationEventsModel)[k]>
}
