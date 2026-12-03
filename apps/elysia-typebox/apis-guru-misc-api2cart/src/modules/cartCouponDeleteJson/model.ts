import { t, type UnwrapSchema } from 'elysia'

export const CartCouponDeleteJsonModel = {
  CartCouponDeleteQuery: t.Object({ id: t.String(), store_id: t.Optional(t.String()) }),
  CartCouponDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ deleted: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartCouponDeleteJsonModel = {
  [k in keyof typeof CartCouponDeleteJsonModel]: UnwrapSchema<(typeof CartCouponDeleteJsonModel)[k]>
}
