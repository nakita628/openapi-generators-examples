import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productsHandler = new Hono()
  .get(
    '/products',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
          '50',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        search: v.optional(v.string()),
        name: v.optional(v.string()),
        'price[lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'price[gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'price[lt]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'price[gt]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'price[eq]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'price[ne]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'alternativePrice[lte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'alternativePrice[gte]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'alternativePrice[lt]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'alternativePrice[gt]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'alternativePrice[eq]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'alternativePrice[ne]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        modifiedSince: v.optional(v.string()),
        createdSince: v.optional(v.string()),
        sortByField: v.optional(v.picklist(['created_at', 'name', 'price', 'id'])),
        isDeleted: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products',
    sValidator(
      'json',
      v.object({
        brand: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Brand of the product'),
            v.metadata({ examples: ['Adidas'] }),
          ),
        ),
        categories: v.optional(
          v.pipe(v.array(v.string()), v.description('Category ID-s of the product')),
        ),
        deletedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
            ),
            v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(3000)),
            v.description('Description of the product'),
            v.metadata({ examples: ['Shoes for sports'] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('Product ID for which you requested the details'),
          v.metadata({ examples: ['P11'] }),
        ),
        imageUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('Absolute URL to the cover image of the product'),
            v.metadata({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] }),
          ),
        ),
        isDeleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description("product deleted from the shop's database"),
            v.metadata({ examples: [true] }),
          ),
        ),
        metaInfo: v.optional(
          v.pipe(
            v.record(v.string(), v.union([v.string(), v.pipe(v.number(), v.integer())])),
            v.description(
              'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
            ),
            v.metadata({ examples: [{ brand: 'addidas', description: 'Shoes for sports' }] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
          ),
          v.metadata({ examples: ['Iphone 11'] }),
        ),
        parentId: v.optional(v.pipe(v.string(), v.description('Parent product id of the product'))),
        price: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Price of the product'),
          ),
        ),
        alternativePrice: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Alternative price of the product'),
          ),
        ),
        sku: v.optional(v.pipe(v.string(), v.description('Product identifier from the shop'))),
        stock: v.optional(
          v.pipe(
            v.number(),
            v.description("Current stock value of the product from the shop's database"),
            v.metadata({ examples: [100] }),
          ),
        ),
        updateEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Facilitate to update the existing product in the same request (updateEnabled = true)',
          ),
          v.metadata({ examples: [false] }),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('URL to the product'),
            v.metadata({ examples: ['http://mydomain.com/product/electronics/product1'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products/batch',
    sValidator(
      'json',
      v.object({
        products: v.pipe(
          v.array(
            v.object({
              brand: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(128)),
                  v.description('Brand of the product'),
                  v.metadata({ examples: ['Adidas'] }),
                ),
              ),
              categories: v.optional(
                v.pipe(v.array(v.string()), v.description('Category ID-s of the product')),
              ),
              deletedAt: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
                  ),
                  v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
                ),
              ),
              description: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(3000)),
                  v.description('Description of the product'),
                  v.metadata({ examples: ['Shoes for sports'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Product ID for which you requested the details'),
                v.metadata({ examples: ['P11'] }),
              ),
              imageUrl: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Absolute URL to the cover image of the product'),
                  v.metadata({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] }),
                ),
              ),
              isDeleted: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description("product deleted from the shop's database"),
                  v.metadata({ examples: [true] }),
                ),
              ),
              metaInfo: v.optional(
                v.pipe(
                  v.record(v.string(), v.union([v.string(), v.pipe(v.number(), v.integer())])),
                  v.description(
                    'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
                  ),
                  v.metadata({ examples: [{ brand: 'addidas', description: 'Shoes for sports' }] }),
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
                ),
                v.metadata({ examples: ['Iphone 11'] }),
              ),
              parentId: v.optional(
                v.pipe(v.string(), v.description('Parent product id of the product')),
              ),
              price: v.optional(
                v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Price of the product'),
                ),
              ),
              alternativePrice: v.optional(
                v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Alternative price of the product'),
                ),
              ),
              sku: v.optional(
                v.pipe(v.string(), v.description('Product identifier from the shop')),
              ),
              stock: v.optional(
                v.pipe(
                  v.number(),
                  v.description("Current stock value of the product from the shop's database"),
                  v.metadata({ examples: [100] }),
                ),
              ),
              url: v.optional(
                v.pipe(
                  v.string(),
                  v.description('URL to the product'),
                  v.metadata({ examples: ['http://mydomain.com/product/electronics/product1'] }),
                ),
              ),
            }),
          ),
          v.description('array of products objects'),
        ),
        updateEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Facilitate to update the existing products in the same request (updateEnabled = true)',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/products/:id/alerts/:type',
    sValidator('param', v.object({ id: v.string(), type: v.literal('back_in_stock') })),
    sValidator(
      'json',
      v.partial(
        v.object({
          contactIdentifiers: v.partial(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address of the contact'),
                v.metadata({ examples: ['elly@example.com'] }),
              ),
              ext_id: v.pipe(
                v.string(),
                v.description('Contact ID in your system'),
                v.metadata({ examples: ['ExternalId'] }),
              ),
              sms: v.pipe(
                v.string(),
                v.description('Sms of the contact'),
                v.metadata({ examples: ['+91xxxxxxxxxx'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
