import { t, type UnwrapSchema } from 'elysia'

export const AppliedCouponsModel = {
  findAllAppliedCouponsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    status: t.Optional(
      t.UnionEnum(['active', 'terminated'], { example: 'active', default: undefined }),
    ),
    external_customer_id: t.Optional(t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' })),
    'coupon_code[]': t.Optional(
      t.Array(t.String(), { example: ['BLACK_FRIDAY_2024', 'CHRISTMAS_2024'] }),
    ),
  }),
} as const

export type AppliedCouponsModel = {
  [k in keyof typeof AppliedCouponsModel]: UnwrapSchema<(typeof AppliedCouponsModel)[k]>
}
