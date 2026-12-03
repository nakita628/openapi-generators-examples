import { t, type UnwrapSchema } from 'elysia'

export const AccountCartListJsonModel = {
  AccountCartListQuery: t.Object({
    params: t.Optional(t.String({ default: 'force_all' })),
    exclude: t.Optional(t.String()),
    request_from_date: t.Optional(t.String()),
    request_to_date: t.Optional(t.String()),
    store_url: t.Optional(t.String()),
    store_key: t.Optional(t.String()),
  }),
  AccountCartListResponse200: t.Object({
    result: t.Optional(
      t.Object({
        carts: t.Optional(
          t.Array(
            t.Object({
              cart_id: t.Optional(t.String()),
              id: t.Optional(t.String()),
              store_key: t.Optional(t.String()),
              total_calls: t.Optional(t.String()),
              url: t.Optional(t.String()),
            }),
          ),
        ),
        carts_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AccountCartListJsonModel = {
  [k in keyof typeof AccountCartListJsonModel]: UnwrapSchema<(typeof AccountCartListJsonModel)[k]>
}
