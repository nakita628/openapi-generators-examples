import { t, type UnwrapSchema } from 'elysia'

export const CartCouponAddJsonModel = {
  CartCouponAddResponse200: t.Object({
    result: t.Optional(t.Object({ coupon_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartCouponAddJsonModel = {
  [k in keyof typeof CartCouponAddJsonModel]: UnwrapSchema<(typeof CartCouponAddJsonModel)[k]>
}
