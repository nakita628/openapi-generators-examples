import { t, type UnwrapSchema } from 'elysia'

export const CartCouponListJsonModel = {
  CartCouponListQuery: t.Object({
    page_cursor: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    coupons_ids: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    date_start_from: t.Optional(t.String()),
    date_start_to: t.Optional(t.String()),
    date_end_from: t.Optional(t.String()),
    date_end_to: t.Optional(t.String()),
    avail: t.Optional(t.Boolean()),
    lang_id: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'id,code,name,description' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
  }),
} as const

export type CartCouponListJsonModel = {
  [k in keyof typeof CartCouponListJsonModel]: UnwrapSchema<(typeof CartCouponListJsonModel)[k]>
}
