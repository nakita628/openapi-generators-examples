import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SiteMigrationDetailSchema } from '../components'

const t = initTRPC.create()

export const siteMigrationDetailsRouter = t.router({
  getSiteMigrationDetails: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'entity_id_at_other_site?': type({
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
        'other_site_name?': type({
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
        'entity_id?': type({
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
        'entity_type?': type({
          'is?': type(
            "'customer' | 'subscription' | 'invoice' | 'credit_note' | 'transaction' | 'order'",
          ).describe(
            '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
          ),
          'is_not?': type(
            "'customer' | 'subscription' | 'invoice' | 'credit_note' | 'transaction' | 'order'",
          ).describe(
            '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
          ),
          'in?': type(
            "'customer' | 'subscription' | 'invoice' | 'credit_note' | 'transaction' | 'order'",
          ).describe(
            '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
          ),
          'not_in?': type(
            "'customer' | 'subscription' | 'invoice' | 'credit_note' | 'transaction' | 'order'",
          ).describe(
            '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
          ),
        }),
        'status?': type({
          'is?': type("'moved_in' | 'moved_out' | 'moving_out'").describe(
            '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
          ),
          'is_not?': type("'moved_in' | 'moved_out' | 'moving_out'").describe(
            '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
          ),
          'in?': type("'moved_in' | 'moved_out' | 'moving_out'").describe(
            '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
          ),
          'not_in?': type("'moved_in' | 'moved_out' | 'moving_out'").describe(
            '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
          ),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            site_migration_detail: SiteMigrationDetailSchema.describe(
              'Resource object representing site_migration_detail',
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
})
