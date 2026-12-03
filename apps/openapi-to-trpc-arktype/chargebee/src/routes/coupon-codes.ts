import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CouponCodeSchema } from '../components'

const t = initTRPC.create()

export const couponCodesRouter = t.router({
  getCouponCodes: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'code?': type({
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
        'coupon_set_name?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'status?': type({
          'is?': type("'not_redeemed' | 'redeemed' | 'archived'").describe(
            '* `not_redeemed` - Can be applied to a subscription.\n* `redeemed` - Cannot be applied to a subscription as the coupon code has been already used.\n* `archived` - Cannot be applied to a subscription as it has been made inactive.',
          ),
          'is_not?': type("'not_redeemed' | 'redeemed' | 'archived'").describe(
            '* `not_redeemed` - Can be applied to a subscription.\n* `redeemed` - Cannot be applied to a subscription as the coupon code has been already used.\n* `archived` - Cannot be applied to a subscription as it has been made inactive.',
          ),
          'in?': type("'not_redeemed' | 'redeemed' | 'archived'").describe(
            '* `not_redeemed` - Can be applied to a subscription.\n* `redeemed` - Cannot be applied to a subscription as the coupon code has been already used.\n* `archived` - Cannot be applied to a subscription as it has been made inactive.',
          ),
          'not_in?': type("'not_redeemed' | 'redeemed' | 'archived'").describe(
            '* `not_redeemed` - Can be applied to a subscription.\n* `redeemed` - Cannot be applied to a subscription as the coupon code has been already used.\n* `archived` - Cannot be applied to a subscription as it has been made inactive.',
          ),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            coupon_code: CouponCodeSchema.describe('Resource object representing coupon_code'),
          }),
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
  getCouponCodesCouponCodeCode: t.procedure
    .input(type({ 'coupon-code-code': 'string' }))
    .output(
      type({
        coupon_code: CouponCodeSchema.describe('Resource object representing coupon_code\n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponCodesCouponCodeCodeArchive: t.procedure
    .input(type({ 'coupon-code-code': 'string' }))
    .output(
      type({
        coupon_code: CouponCodeSchema.describe('Resource object representing coupon_code\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
