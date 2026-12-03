import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomerSchema, PromotionalCreditSchema } from '../components'

const t = initTRPC.create()

export const promotionalCreditsRouter = t.router({
  getPromotionalCreditsAccountCreditId: t.procedure
    .input(type({ 'account-credit-id': 'string' }))
    .output(
      type({
        promotional_credit: PromotionalCreditSchema.describe(
          'Resource object representing promotional_credit\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPromotionalCredits: t.procedure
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
        }),
        'created_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'type?': type({
          'is?': type("'increment' | 'decrement'").describe(
            '* `increment` - Increment\n* `decrement` - Decrement',
          ),
          'is_not?': type("'increment' | 'decrement'").describe(
            '* `increment` - Increment\n* `decrement` - Decrement',
          ),
          'in?': type("'increment' | 'decrement'").describe(
            '* `increment` - Increment\n* `decrement` - Decrement',
          ),
          'not_in?': type("'increment' | 'decrement'").describe(
            '* `increment` - Increment\n* `decrement` - Decrement',
          ),
        }),
        'customer_id?': type({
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
      }),
    )
    .output(
      type({
        list: type(
          type({
            promotional_credit: PromotionalCreditSchema.describe(
              'Resource object representing promotional_credit',
            ),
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
  postPromotionalCreditsDeduct: t.procedure
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        promotional_credit: PromotionalCreditSchema.describe(
          'Resource object representing promotional_credit\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionalCreditsSet: t.procedure
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        promotional_credit: PromotionalCreditSchema.describe(
          'Resource object representing promotional_credit\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionalCreditsAdd: t.procedure
    .output(
      type({
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        promotional_credit: PromotionalCreditSchema.describe(
          'Resource object representing promotional_credit\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
