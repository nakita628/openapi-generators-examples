import { t, type UnwrapSchema } from 'elysia'

export const CartCouponCountJsonModel = {
  CartCouponCountQuery: t.Object({
    store_id: t.Optional(t.String()),
    date_start_from: t.Optional(t.String()),
    date_start_to: t.Optional(t.String()),
    date_end_from: t.Optional(t.String()),
    date_end_to: t.Optional(t.String()),
    avail: t.Optional(t.Boolean({ default: true })),
  }),
  CartCouponCountResponse200: t.Object({
    result: t.Optional(t.Object({ coupons_count: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartCouponCountJsonModel = {
  [k in keyof typeof CartCouponCountJsonModel]: UnwrapSchema<(typeof CartCouponCountJsonModel)[k]>
}
