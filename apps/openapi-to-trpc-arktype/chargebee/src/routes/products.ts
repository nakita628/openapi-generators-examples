import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductSchema, VariantSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProductsProductId: t.procedure
    .input(type({ 'product-id': 'string' }))
    .output(type({ product: ProductSchema.describe('Resource object representing product\n') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductsProductId: t.procedure
    .input(type({ 'product-id': 'string' }))
    .output(type({ product: ProductSchema.describe('Resource object representing product\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductsProductIdDelete: t.procedure
    .input(type({ 'product-id': 'string' }))
    .output(type({ product: ProductSchema.describe('Resource object representing product\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductsProductIdUpdateOptions: t.procedure
    .input(type({ 'product-id': 'string' }))
    .output(type({ product: ProductSchema.describe('Resource object representing product\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProducts: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'include_deleted?': 'boolean',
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
          'is?': type("'active' | 'inactive'").describe(
            '* `active` - active\n* `inactive` - inactive',
          ),
          'is_not?': type("'active' | 'inactive'").describe(
            '* `active` - active\n* `inactive` - inactive',
          ),
          'in?': type("'active' | 'inactive'").describe(
            '* `active` - active\n* `inactive` - inactive',
          ),
          'not_in?': type("'active' | 'inactive'").describe(
            '* `active` - active\n* `inactive` - inactive',
          ),
        }),
        'shippable?': type({ 'is?': "'true' | 'false'" }),
        'has_variant?': type({ 'is?': "'true' | 'false'" }),
        'created_at?': type({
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
        'sort_by?': type({
          'asc?': "'name' | 'id' | 'created_at' | 'updated_at'",
          'desc?': "'name' | 'id' | 'created_at' | 'updated_at'",
          '+': 'delete',
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({ product: ProductSchema.describe('Resource object representing product') }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProducts: t.procedure
    .output(type({ product: ProductSchema.describe('Resource object representing product\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsProductIdVariants: t.procedure
    .input(
      type({
        'product-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'include_deleted?': 'boolean',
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
        'sku?': type({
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
          'is?': type("'active' | 'inactive'").describe(
            '* `active` - active\n* `inactive` - inactive',
          ),
          'is_not?': type("'active' | 'inactive'").describe(
            '* `active` - active\n* `inactive` - inactive',
          ),
          'in?': type("'active' | 'inactive'").describe(
            '* `active` - active\n* `inactive` - inactive',
          ),
          'not_in?': type("'active' | 'inactive'").describe(
            '* `active` - active\n* `inactive` - inactive',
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
          type({ variant: VariantSchema.describe('Resource object representing variant') }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductsProductIdVariants: t.procedure
    .input(type({ 'product-id': 'string' }))
    .output(type({ variant: VariantSchema.describe('Resource object representing variant\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
