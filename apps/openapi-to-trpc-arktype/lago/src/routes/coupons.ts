import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CouponBaseInputSchema,
  CouponCreateInputSchema,
  CouponSchema,
  CouponsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const couponsRouter = t.router({
  getCoupons: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(CouponsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoupons: t.procedure
    .input(CouponCreateInputSchema)
    .output(CouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCouponsCode: t.procedure
    .input(type({ code: 'string' }))
    .output(CouponSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCouponsCode: t.procedure
    .input(type({ code: 'string', coupon: CouponBaseInputSchema }))
    .output(CouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCouponsCode: t.procedure
    .input(type({ code: 'string' }))
    .output(CouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
