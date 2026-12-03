import { t, type UnwrapSchema } from 'elysia'
import { NotificationEventConditionSchema, PaginationMetaSchema } from '../../components/schemas'

export const NotificationEventConditionsModel = {
  findNotificationsEventsConditionsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[associated_record_type][eq]': t.Optional(
      t.UnionEnum(['account', 'phone_number'], { example: 'phone_number', default: undefined }),
    ),
  }),
  findNotificationsEventsConditionsResponse200: t.Object({
    data: t.Optional(t.Array(NotificationEventConditionSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
} as const

export type NotificationEventConditionsModel = {
  [k in keyof typeof NotificationEventConditionsModel]: UnwrapSchema<
    (typeof NotificationEventConditionsModel)[k]
  >
}
