import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DownloadSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const usagesRouter = t.router({
  postUsagesPdf: t.procedure
    .output(type({ download: DownloadSchema.describe('Resource object representing download\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsages: t.procedure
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
        'subscription_id?': type({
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
        'usage_date?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'updated_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'item_price_id?': type({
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
        'invoice_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
        }),
        'source?': type({
          'is?': type("'admin_console' | 'api' | 'bulk_operation'").describe(
            '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
          ),
          'is_not?': type("'admin_console' | 'api' | 'bulk_operation'").describe(
            '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
          ),
          'in?': type("'admin_console' | 'api' | 'bulk_operation'").describe(
            '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
          ),
          'not_in?': type("'admin_console' | 'api' | 'bulk_operation'").describe(
            '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
          ),
        }),
        'sort_by?': type({
          'asc?': "'usage_date' | 'updated_at'",
          'desc?': "'usage_date' | 'updated_at'",
          '+': 'delete',
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({ usage: UsageSchema.describe('Resource object representing usage') }),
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
