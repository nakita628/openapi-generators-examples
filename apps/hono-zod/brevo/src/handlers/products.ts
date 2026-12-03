import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productsHandler = new Hono()
  .get(
    '/products',
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        name: z.string().exactOptional(),
        'price[lte]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price[gte]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price[lt]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price[gt]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price[eq]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'price[ne]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'alternativePrice[lte]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'alternativePrice[gte]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'alternativePrice[lt]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'alternativePrice[gt]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'alternativePrice[eq]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'alternativePrice[ne]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        sortByField: z.enum(['created_at', 'name', 'price', 'id']).exactOptional(),
        isDeleted: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products',
    sValidator(
      'json',
      z.object({
        brand: z
          .string()
          .max(128)
          .meta({ description: 'Brand of the product', examples: ['Adidas'] })
          .exactOptional(),
        categories: z
          .array(z.string())
          .meta({ description: 'Category ID-s of the product' })
          .exactOptional(),
        deletedAt: z
          .string()
          .meta({
            description:
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
            examples: ['2017-05-12T12:30:00Z'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(3000)
          .meta({ description: 'Description of the product', examples: ['Shoes for sports'] })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Product ID for which you requested the details',
            examples: ['P11'],
          }),
        imageUrl: z
          .string()
          .meta({
            description: 'Absolute URL to the cover image of the product',
            examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
          })
          .exactOptional(),
        isDeleted: z
          .boolean()
          .meta({ description: "product deleted from the shop's database", examples: [true] })
          .exactOptional(),
        metaInfo: z
          .record(z.string(), z.xor([z.string(), z.int()]))
          .meta({
            description:
              'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
            examples: [{ brand: 'addidas', description: 'Shoes for sports' }],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
            examples: ['Iphone 11'],
          }),
        parentId: z
          .string()
          .meta({ description: 'Parent product id of the product' })
          .exactOptional(),
        price: z.float32().meta({ description: 'Price of the product' }).exactOptional(),
        alternativePrice: z
          .float32()
          .meta({ description: 'Alternative price of the product' })
          .exactOptional(),
        sku: z.string().meta({ description: 'Product identifier from the shop' }).exactOptional(),
        stock: z
          .number()
          .meta({
            description: "Current stock value of the product from the shop's database",
            examples: [100],
          })
          .exactOptional(),
        updateEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Facilitate to update the existing product in the same request (updateEnabled = true)',
            examples: [false],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'URL to the product',
            examples: ['http://mydomain.com/product/electronics/product1'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products/batch',
    sValidator(
      'json',
      z.object({
        products: z
          .array(
            z.object({
              brand: z
                .string()
                .max(128)
                .meta({ description: 'Brand of the product', examples: ['Adidas'] })
                .exactOptional(),
              categories: z
                .array(z.string())
                .meta({ description: 'Category ID-s of the product' })
                .exactOptional(),
              deletedAt: z
                .string()
                .meta({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
                  examples: ['2017-05-12T12:30:00Z'],
                })
                .exactOptional(),
              description: z
                .string()
                .max(3000)
                .meta({ description: 'Description of the product', examples: ['Shoes for sports'] })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'Product ID for which you requested the details',
                  examples: ['P11'],
                }),
              imageUrl: z
                .string()
                .meta({
                  description: 'Absolute URL to the cover image of the product',
                  examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
                })
                .exactOptional(),
              isDeleted: z
                .boolean()
                .meta({ description: "product deleted from the shop's database", examples: [true] })
                .exactOptional(),
              metaInfo: z
                .record(z.string(), z.xor([z.string(), z.int()]))
                .meta({
                  description:
                    'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
                  examples: [{ brand: 'addidas', description: 'Shoes for sports' }],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
                  examples: ['Iphone 11'],
                }),
              parentId: z
                .string()
                .meta({ description: 'Parent product id of the product' })
                .exactOptional(),
              price: z.float32().meta({ description: 'Price of the product' }).exactOptional(),
              alternativePrice: z
                .float32()
                .meta({ description: 'Alternative price of the product' })
                .exactOptional(),
              sku: z
                .string()
                .meta({ description: 'Product identifier from the shop' })
                .exactOptional(),
              stock: z
                .number()
                .meta({
                  description: "Current stock value of the product from the shop's database",
                  examples: [100],
                })
                .exactOptional(),
              url: z
                .string()
                .meta({
                  description: 'URL to the product',
                  examples: ['http://mydomain.com/product/electronics/product1'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'array of products objects' }),
        updateEnabled: z
          .boolean()
          .meta({
            description:
              'Facilitate to update the existing products in the same request (updateEnabled = true)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/products/:id/alerts/:type',
    sValidator('param', z.object({ id: z.string(), type: z.literal('back_in_stock') })),
    sValidator(
      'json',
      z.object({
        contactIdentifiers: z
          .object({
            email: z
              .email()
              .meta({ description: 'Email address of the contact', examples: ['elly@example.com'] })
              .exactOptional(),
            ext_id: z
              .string()
              .meta({ description: 'Contact ID in your system', examples: ['ExternalId'] })
              .exactOptional(),
            sms: z
              .string()
              .meta({ description: 'Sms of the contact', examples: ['+91xxxxxxxxxx'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
