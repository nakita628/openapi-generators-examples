import { t, type UnwrapSchema } from 'elysia'

export const CouponsModel = {
  findAllCouponsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
  findCouponParams: t.Object({ code: t.String({ example: 'startup_deal' }) }),
  updateCouponParams: t.Object({ code: t.String({ example: 'startup_deal' }) }),
  destroyCouponParams: t.Object({ code: t.String({ example: 'startup_deal' }) }),
} as const

export type CouponsModel = {
  [k in keyof typeof CouponsModel]: UnwrapSchema<(typeof CouponsModel)[k]>
}
