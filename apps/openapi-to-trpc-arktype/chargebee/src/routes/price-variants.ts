import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PriceVariantSchema } from '../components'

const t = initTRPC.create()

export const priceVariantsRouter = t.router({
  postPriceVariantsPriceVariantIdDelete: t.procedure
    .input(type({ 'price-variant-id': 'string' }))
    .output(
      type({
        price_variant: PriceVariantSchema.describe('Resource object representing price_variant\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceVariants: t.procedure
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
        'status?': type({
          'is?': type("'active' | 'archived'").describe(
            '* `active` - Active\n* `archived` - Archived',
          ),
          'is_not?': type("'active' | 'archived'").describe(
            '* `active` - Active\n* `archived` - Archived',
          ),
          'in?': type("'active' | 'archived'").describe(
            '* `active` - Active\n* `archived` - Archived',
          ),
          'not_in?': type("'active' | 'archived'").describe(
            '* `active` - Active\n* `archived` - Archived',
          ),
        }),
        'updated_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'created_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'business_entity_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
        }),
        'include_site_level_resources?': type({ 'is?': "'true' | 'false'" }),
        'sort_by?': type({
          'asc?': "'name' | 'id' | 'status' | 'created_at' | 'updated_at'",
          'desc?': "'name' | 'id' | 'status' | 'created_at' | 'updated_at'",
          '+': 'delete',
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            price_variant: PriceVariantSchema.describe(
              'Resource object representing price_variant',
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
  postPriceVariants: t.procedure
    .output(
      type({
        price_variant: PriceVariantSchema.describe('Resource object representing price_variant\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceVariantsPriceVariantId: t.procedure
    .input(type({ 'price-variant-id': 'string' }))
    .output(
      type({
        price_variant: PriceVariantSchema.describe('Resource object representing price_variant\n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPriceVariantsPriceVariantId: t.procedure
    .input(type({ 'price-variant-id': 'string' }))
    .output(
      type({
        price_variant: PriceVariantSchema.describe('Resource object representing price_variant\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
