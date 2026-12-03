import { t, type UnwrapSchema } from 'elysia'

export const CartCouponConditionAddJsonModel = {
  CartCouponConditionAddQuery: t.Object({
    store_id: t.Optional(t.String()),
    coupon_id: t.String(),
    target: t.Optional(t.String({ default: 'coupon_prerequisite' })),
    entity: t.UnionEnum(['order', 'order_shipping_address', 'product', 'customer'], {
      default: undefined,
    }),
    key: t.UnionEnum(
      [
        'total',
        'subtotal',
        'shipping_total',
        'total_quantity',
        'total_weight',
        'country',
        'product_id',
        'variant_id',
        'category_id',
        'customer_id',
        'item_price',
        'item_total_price',
        'item_quantity',
      ],
      { default: undefined },
    ),
    operator: t.UnionEnum(['==', '<', '<=', '>', '>=', 'ONE_OF'], { default: undefined }),
    value: t.String(),
  }),
  CartCouponConditionAddResponse200: t.Object({
    result: t.Optional(t.Object({ status: t.Optional(t.Boolean()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartCouponConditionAddJsonModel = {
  [k in keyof typeof CartCouponConditionAddJsonModel]: UnwrapSchema<
    (typeof CartCouponConditionAddJsonModel)[k]
  >
}
