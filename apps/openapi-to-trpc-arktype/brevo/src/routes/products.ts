import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetProductDetailsSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      type({
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
        'ids?': 'string[]',
        'search?': 'string',
        'name?': 'string',
        'price[lte]?': 'number',
        'price[gte]?': 'number',
        'price[lt]?': 'number',
        'price[gt]?': 'number',
        'price[eq]?': 'number',
        'price[ne]?': 'number',
        'alternativePrice[lte]?': 'number',
        'alternativePrice[gte]?': 'number',
        'alternativePrice[lt]?': 'number',
        'alternativePrice[gt]?': 'number',
        'alternativePrice[eq]?': 'number',
        'alternativePrice[ne]?': 'number',
        'categories?': 'string[]',
        'modifiedSince?': 'string',
        'createdSince?': 'string',
        'sortByField?': "'created_at' | 'name' | 'price' | 'id'",
        'isDeleted?': 'string',
      }),
    )
    .output(
      type({
        count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of products'),
        products: type(GetProductDetailsSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProducts: t.procedure
    .input(
      type({
        'brand?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Brand of the product'),
        'categories?': type('string[]').describe('Category ID-s of the product'),
        'deletedAt?': type('string').describe(
          "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe('Description of the product'),
        id: type('string').describe('Product ID for which you requested the details'),
        'imageUrl?': type('string').describe('Absolute URL to the cover image of the product'),
        'isDeleted?': type('boolean').describe("product deleted from the shop's database"),
        'metaInfo?': type({ '[string]': 'string | number.integer' }).describe(
          'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
        ),
        name: type('string').describe(
          '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
        ),
        'parentId?': type('string').describe('Parent product id of the product'),
        'price?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Price of the product'),
        'alternativePrice?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Alternative price of the product'),
        'sku?': type('string').describe('Product identifier from the shop'),
        'stock?': type('number').describe(
          "Current stock value of the product from the shop's database",
        ),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing product in the same request (updateEnabled = true)',
        ),
        'url?': type('string').describe('URL to the product'),
      }),
    )
    .output(
      type({ 'id?': type('string').describe('ID of the product when a new product is created') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductsBatch: t.procedure
    .input(
      type({
        products: type(
          type({
            'brand?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
              )
              .describe('Brand of the product'),
            'categories?': type('string[]').describe('Category ID-s of the product'),
            'deletedAt?': type('string').describe(
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
            ),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'),
              )
              .describe('Description of the product'),
            id: type('string').describe('Product ID for which you requested the details'),
            'imageUrl?': type('string').describe('Absolute URL to the cover image of the product'),
            'isDeleted?': type('boolean').describe("product deleted from the shop's database"),
            'metaInfo?': type({ '[string]': 'string | number.integer' }).describe(
              'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
            ),
            name: type('string').describe(
              '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
            ),
            'parentId?': type('string').describe('Parent product id of the product'),
            'price?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Price of the product'),
            'alternativePrice?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Alternative price of the product'),
            'sku?': type('string').describe('Product identifier from the shop'),
            'stock?': type('number').describe(
              "Current stock value of the product from the shop's database",
            ),
            'url?': type('string').describe('URL to the product'),
          }),
        )
          .array()
          .describe('array of products objects'),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing products in the same request (updateEnabled = true)',
        ),
      }),
    )
    .output(
      type({
        'createdCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of the new created products'),
        'updatedCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of the existing products updated'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetProductDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductsIdAlertsType: t.procedure
    .input(
      type({
        id: 'string',
        type: "'back_in_stock'",
        'contactIdentifiers?': type({
          'email?': type('string.email').describe('Email address of the contact'),
          'ext_id?': type('string').describe('Contact ID in your system'),
          'sms?': type('string').describe('Sms of the contact'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
