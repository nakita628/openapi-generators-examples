import { t, type UnwrapSchema } from 'elysia'

export const CustomerCountJsonModel = {
  CustomerCountQuery: t.Object({
    group_id: t.Optional(t.String()),
    created_from: t.Optional(t.String()),
    created_to: t.Optional(t.String()),
    modified_from: t.Optional(t.String()),
    modified_to: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    customer_list_id: t.Optional(t.String()),
    avail: t.Optional(t.Boolean({ default: true })),
  }),
  CustomerCountResponse200: t.Object({
    result: t.Optional(
      t.Object({ customers_count: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CustomerCountJsonModel = {
  [k in keyof typeof CustomerCountJsonModel]: UnwrapSchema<(typeof CustomerCountJsonModel)[k]>
}
