import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const productsHandler = new Hono()
  .get(
    '/products',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        ids: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        'price[lte]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'price[gte]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'price[lt]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'price[gt]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'price[eq]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'price[ne]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'alternativePrice[lte]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'alternativePrice[gte]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'alternativePrice[lt]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'alternativePrice[gt]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'alternativePrice[eq]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'alternativePrice[ne]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        categories: Type.Optional(Type.Array(Type.String())),
        modifiedSince: Type.Optional(Type.String()),
        createdSince: Type.Optional(Type.String()),
        sortByField: Type.Optional(
          Type.Union([
            Type.Literal('created_at'),
            Type.Literal('name'),
            Type.Literal('price'),
            Type.Literal('id'),
          ]),
        ),
        isDeleted: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products',
    tbValidator(
      'json',
      Type.Object({
        brand: Type.Optional(
          Type.String({
            maxLength: 128,
            description: 'Brand of the product',
            examples: ['Adidas'],
          }),
        ),
        categories: Type.Optional(
          Type.Array(Type.String(), { description: 'Category ID-s of the product' }),
        ),
        deletedAt: Type.Optional(
          Type.String({
            description:
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
            examples: ['2017-05-12T12:30:00Z'],
          }),
        ),
        description: Type.Optional(
          Type.String({
            maxLength: 3000,
            description: 'Description of the product',
            examples: ['Shoes for sports'],
          }),
        ),
        id: Type.String({
          description: 'Product ID for which you requested the details',
          examples: ['P11'],
        }),
        imageUrl: Type.Optional(
          Type.String({
            description: 'Absolute URL to the cover image of the product',
            examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
          }),
        ),
        isDeleted: Type.Optional(
          Type.Boolean({
            description: "product deleted from the shop's database",
            examples: [true],
          }),
        ),
        metaInfo: Type.Optional(
          Type.Record(Type.String(), Type.Union([Type.String(), Type.Integer()]), {
            description:
              'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
            examples: [{ brand: 'addidas', description: 'Shoes for sports' }],
          }),
        ),
        name: Type.String({
          description:
            '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
          examples: ['Iphone 11'],
        }),
        parentId: Type.Optional(Type.String({ description: 'Parent product id of the product' })),
        price: Type.Optional(Type.Number({ description: 'Price of the product' })),
        alternativePrice: Type.Optional(
          Type.Number({ description: 'Alternative price of the product' }),
        ),
        sku: Type.Optional(Type.String({ description: 'Product identifier from the shop' })),
        stock: Type.Optional(
          Type.Number({
            description: "Current stock value of the product from the shop's database",
            examples: [100],
          }),
        ),
        updateEnabled: Type.Optional(
          Type.Boolean({
            description:
              'Facilitate to update the existing product in the same request (updateEnabled = true)',
            examples: [false],
            default: false,
          }),
        ),
        url: Type.Optional(
          Type.String({
            description: 'URL to the product',
            examples: ['http://mydomain.com/product/electronics/product1'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products/batch',
    tbValidator(
      'json',
      Type.Object({
        products: Type.Array(
          Type.Object({
            brand: Type.Optional(
              Type.String({
                maxLength: 128,
                description: 'Brand of the product',
                examples: ['Adidas'],
              }),
            ),
            categories: Type.Optional(
              Type.Array(Type.String(), { description: 'Category ID-s of the product' }),
            ),
            deletedAt: Type.Optional(
              Type.String({
                description:
                  "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
                examples: ['2017-05-12T12:30:00Z'],
              }),
            ),
            description: Type.Optional(
              Type.String({
                maxLength: 3000,
                description: 'Description of the product',
                examples: ['Shoes for sports'],
              }),
            ),
            id: Type.String({
              description: 'Product ID for which you requested the details',
              examples: ['P11'],
            }),
            imageUrl: Type.Optional(
              Type.String({
                description: 'Absolute URL to the cover image of the product',
                examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
              }),
            ),
            isDeleted: Type.Optional(
              Type.Boolean({
                description: "product deleted from the shop's database",
                examples: [true],
              }),
            ),
            metaInfo: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Integer()]), {
                description:
                  'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
                examples: [{ brand: 'addidas', description: 'Shoes for sports' }],
              }),
            ),
            name: Type.String({
              description:
                '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
              examples: ['Iphone 11'],
            }),
            parentId: Type.Optional(
              Type.String({ description: 'Parent product id of the product' }),
            ),
            price: Type.Optional(Type.Number({ description: 'Price of the product' })),
            alternativePrice: Type.Optional(
              Type.Number({ description: 'Alternative price of the product' }),
            ),
            sku: Type.Optional(Type.String({ description: 'Product identifier from the shop' })),
            stock: Type.Optional(
              Type.Number({
                description: "Current stock value of the product from the shop's database",
                examples: [100],
              }),
            ),
            url: Type.Optional(
              Type.String({
                description: 'URL to the product',
                examples: ['http://mydomain.com/product/electronics/product1'],
              }),
            ),
          }),
          { description: 'array of products objects' },
        ),
        updateEnabled: Type.Optional(
          Type.Boolean({
            description:
              'Facilitate to update the existing products in the same request (updateEnabled = true)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/products/:id/alerts/:type',
    tbValidator('param', Type.Object({ id: Type.String(), type: Type.Literal('back_in_stock') })),
    tbValidator(
      'json',
      Type.Object({
        contactIdentifiers: Type.Optional(
          Type.Object({
            email: Type.Optional(
              Type.String({
                format: 'email',
                description: 'Email address of the contact',
                examples: ['elly@example.com'],
              }),
            ),
            ext_id: Type.Optional(
              Type.String({ description: 'Contact ID in your system', examples: ['ExternalId'] }),
            ),
            sms: Type.Optional(
              Type.String({ description: 'Sms of the contact', examples: ['+91xxxxxxxxxx'] }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
