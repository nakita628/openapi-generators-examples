import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productsHandler = new Hono()
  .get(
    '/products',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'name?': 'string',
        'price[lte]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price[gte]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price[lt]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price[gt]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price[eq]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price[ne]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'alternativePrice[lte]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'alternativePrice[gte]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'alternativePrice[lt]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'alternativePrice[gt]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'alternativePrice[eq]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'alternativePrice[ne]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'categories?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'modifiedSince?': 'string',
        'createdSince?': 'string',
        'sortByField?': "'created_at' | 'name' | 'price' | 'id'",
        'isDeleted?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products/batch',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/products/:id/alerts/:type',
    sValidator('param', type({ id: 'string', type: "'back_in_stock'" })),
    sValidator(
      'json',
      type({
        'contactIdentifiers?': type({
          'email?': type('string.email').describe('Email address of the contact'),
          'ext_id?': type('string').describe('Contact ID in your system'),
          'sms?': type('string').describe('Sms of the contact'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
