import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntitlementSchema } from '../components'

const t = initTRPC.create()

export const entitlementsRouter = t.router({
  getEntitlements: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'feature_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'entity_type?': type({
          'is?': type("'plan' | 'addon' | 'charge' | 'plan_price' | 'addon_price'").describe(
            '* `plan` - Plan\n* `addon` - Addon\n* `charge` - Charge\n* `plan_price` - Plan Price\n* `addon_price` - Addon Price',
          ),
          'in?': type("'plan' | 'addon' | 'charge' | 'plan_price' | 'addon_price'").describe(
            '* `plan` - Plan\n* `addon` - Addon\n* `charge` - Charge\n* `plan_price` - Plan Price\n* `addon_price` - Addon Price',
          ),
        }),
        'entity_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            entitlement: EntitlementSchema.describe('Resource object representing entitlement'),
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
  postEntitlements: t.procedure
    .output(
      type({
        list: type(
          type({
            entitlement: EntitlementSchema.describe('Resource object representing entitlement'),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
