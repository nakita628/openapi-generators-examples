import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppliedCouponInputSchema,
  AppliedCouponSchema,
  AppliedCouponsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const appliedCouponsRouter = t.router({
  getAppliedCoupons: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'status?': "'active' | 'terminated'",
        'external_customer_id?': 'string',
        'coupon_code[]?': 'string[]',
      }),
    )
    .output(AppliedCouponsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppliedCoupons: t.procedure
    .input(AppliedCouponInputSchema)
    .output(AppliedCouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
