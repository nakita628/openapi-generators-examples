import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const siteMigrationDetailsHandler = new Hono().get(
  '/site_migration_details',
  sValidator(
    'query',
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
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
  ),
  sValidator(
    'header',
    type({
      'chargebee-request-origin-device?': type('string').describe(
        'The device from which the customer has made the request',
      ),
      'chargebee-request-origin-user?': type('string.email').describe(
        'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      ),
      'chargebee-request-origin-user-encoded?': type('string.email').describe(
        'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      ),
      'chargebee-request-origin-ip?': type('string')
        .and(
          /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
        )
        .describe('The IP address of the customer where the request originated'),
      'chargebee-business-entity-id?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
