import { t, type UnwrapSchema } from 'elysia'

export const CartListJsonModel = {
  CartListResponse200: t.Object({
    result: t.Optional(
      t.Object({
        supported_carts: t.Optional(
          t.Array(
            t.Object({
              cart_id: t.Optional(t.String()),
              cart_name: t.Optional(t.String()),
              cart_versions: t.Optional(t.String()),
              params: t.Optional(t.Array(t.String())),
            }),
          ),
        ),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartListJsonModel = {
  [k in keyof typeof CartListJsonModel]: UnwrapSchema<(typeof CartListJsonModel)[k]>
}
