import { t, type UnwrapSchema } from 'elysia'
import { SubscriberSchema } from '../../components/schemas'

export const SubscriberListJsonModel = {
  SubscriberListQuery: t.Object({
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    subscribed: t.Optional(t.Boolean()),
    store_id: t.Optional(t.String()),
    email: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'force_all' })),
    exclude: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    page_cursor: t.Optional(t.String()),
    response_fields: t.Optional(t.String()),
  }),
  SubscriberListResponse200: t.Object({
    result: t.Optional(
      t.Object({
        subscribers: t.Optional(t.Array(SubscriberSchema)),
        total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type SubscriberListJsonModel = {
  [k in keyof typeof SubscriberListJsonModel]: UnwrapSchema<(typeof SubscriberListJsonModel)[k]>
}
