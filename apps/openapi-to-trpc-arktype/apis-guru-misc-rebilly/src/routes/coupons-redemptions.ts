import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CouponRedemptionSchema } from '../components'

const t = initTRPC.create()

export const couponsRedemptionsRouter = t.router({
  getCouponsRedemptions: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': 'string',
        'q?': 'string',
        'sort?': 'string[]',
      }),
    )
    .output(type(CouponRedemptionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponsRedemptions: t.procedure
    .input(CouponRedemptionSchema)
    .output(CouponRedemptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCouponsRedemptionsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(CouponRedemptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponsRedemptionsIdCancel: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
