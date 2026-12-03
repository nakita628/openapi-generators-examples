import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CouponSetSchema } from '../components'

const t = initTRPC.create()

export const couponSetsRouter = t.router({
  getCouponSets: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'name?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'coupon_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'total_count?': type({
          'is?': type('string').and(/^-?\d+$/),
          'is_not?': type('string').and(/^-?\d+$/),
          'lt?': type('string').and(/^-?\d+$/),
          'lte?': type('string').and(/^-?\d+$/),
          'gt?': type('string').and(/^-?\d+$/),
          'gte?': type('string').and(/^-?\d+$/),
          'between?': type('string').and(/^\[-?\d+,-?\d+\]$/),
        }),
        'redeemed_count?': type({
          'is?': type('string').and(/^-?\d+$/),
          'is_not?': type('string').and(/^-?\d+$/),
          'lt?': type('string').and(/^-?\d+$/),
          'lte?': type('string').and(/^-?\d+$/),
          'gt?': type('string').and(/^-?\d+$/),
          'gte?': type('string').and(/^-?\d+$/),
          'between?': type('string').and(/^\[-?\d+,-?\d+\]$/),
        }),
        'archived_count?': type({
          'is?': type('string').and(/^-?\d+$/),
          'is_not?': type('string').and(/^-?\d+$/),
          'lt?': type('string').and(/^-?\d+$/),
          'lte?': type('string').and(/^-?\d+$/),
          'gt?': type('string').and(/^-?\d+$/),
          'gte?': type('string').and(/^-?\d+$/),
          'between?': type('string').and(/^\[-?\d+,-?\d+\]$/),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set') }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponSets: t.procedure
    .output(
      type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set\n') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponSetsCouponSetIdUpdate: t.procedure
    .input(type({ 'coupon-set-id': 'string' }))
    .output(
      type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set\n') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCouponSetsCouponSetId: t.procedure
    .input(type({ 'coupon-set-id': 'string' }))
    .output(
      type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set\n') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponSetsCouponSetIdAddCouponCodes: t.procedure
    .input(type({ 'coupon-set-id': 'string' }))
    .output(
      type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set\n') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponSetsCouponSetIdDeleteUnusedCouponCodes: t.procedure
    .input(type({ 'coupon-set-id': 'string' }))
    .output(
      type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set\n') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponSetsCouponSetIdDelete: t.procedure
    .input(type({ 'coupon-set-id': 'string' }))
    .output(
      type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set\n') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
