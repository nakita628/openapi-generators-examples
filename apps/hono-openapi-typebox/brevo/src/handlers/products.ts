import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, GetProductDetailsSchema, ErrorModelResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const productsHandler = new Hono()
  .get(
    '/products',
    describeRoute({
      operationId: 'getProducts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    count: 2,
                    products: [
                      {
                        categories: ['279638835374', '279502848174'],
                        createdAt: '2022-06-30T10:29:16.078Z',
                        id: 7498033266862,
                        imageUrl: 'http://mydomain.com/product-absoulte-url/img.jpeg',
                        isDeleted: true,
                        modifiedAt: '2022-06-30T10:29:16.078Z',
                        name: 'Alpina Panoma Classic',
                        price: 49.95,
                        alternativePrice: 39.95,
                        s3Original: 'https://img-ecom.mailinblue.com/path-to-original/img.jpg',
                        s3ThumbAnalytics:
                          'https://img-ecom.mailinblue.com/path-to-analytics/img.jpg',
                        s3ThumbEditor: 'https://img-ecom.mailinblue.com/path-to-editor/img.jpg',
                        sku: '186622-9',
                        stock: 100,
                        url: 'https://mydomain.com/products/alpina-panoma-classic',
                      },
                      {
                        categories: ['2d79638835374', '27d9502848174'],
                        createdAt: '2022-06-30T10:29:16.078Z',
                        id: 7498033266862,
                        imageUrl: 'http://mydomain.com/product-absoulte-url/img.jpeg',
                        isDeleted: true,
                        metaInfo: { brand: 'addidas', description: 'Shoes for sports' },
                        modifiedAt: '2022-06-30T10:29:16.078Z',
                        name: 'Alpina Panoma Classic2',
                        price: 49.95,
                        alternativePrice: 44.95,
                        s3Original: 'https://img-ecom.mailinblue.com/path-to-original/img.jpg',
                        s3ThumbAnalytics:
                          'https://img-ecom.mailinblue.com/path-to-analytics/img.jpg',
                        s3ThumbEditor: 'https://img-ecom.mailinblue.com/path-to-editor/img.jpg',
                        sku: '186622-9',
                        stock: 350,
                        url: 'https://mydomain.com/products/alpina-panoma-classic2',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer({ description: 'Number of products', examples: [17655] }),
                    products: Type.Array(GetProductDetailsSchema),
                  }),
                ),
              ),
            },
          },
          description: 'All products listed',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Return all your products',
      description:
        'Retrieve a paginated list of all ecommerce products stored in your Brevo account. Results are sorted by creation date in descending order by default, and can be filtered by product IDs, name (minimum 3 characters), price range, category IDs, modification date, creation date, or deletion status. Use the `search` parameter to query across SKU, name, and ID simultaneously — results are prioritized as exact SKU match > SKU prefix match > name match > ID match. Pagination defaults to 50 products per page (maximum 1000), and the response includes a `count` field with the total number of matching products.',
      tags: ['Ecommerce'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products',
    describeRoute({
      operationId: 'createUpdateProduct',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 21 } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'ID of the product when a new product is created',
                        examples: ['P11'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Product created',
        },
        '204': { description: 'Product updated' },
        '400': ErrorModelResponse,
      },
      summary: 'Create/Update a product',
      description:
        'Create a new ecommerce product or update an existing one, identified by the mandatory `id` field. When `updateEnabled` is `false` (the default), the endpoint inserts a new product and returns `201`; if the product ID already exists, a `400` error is returned. When `updateEnabled` is `true`, the endpoint performs an upsert, returning `201` for a new product or `204` for an update. The `name` field is mandatory for creation but optional for updates. Product images are downloaded, validated (max 5 MB, formats: jpeg, jpg, png, bmp, gif, webp), and re-hosted on S3. The `metaInfo` object supports up to 20 keys with a cumulative size limit of approximately 1000 KB.',
      tags: ['Ecommerce'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products/batch',
    describeRoute({
      operationId: 'createUpdateBatchProducts',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { createdCount: 2, updatedCount: 7 } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    createdCount: Type.Optional(
                      Type.Integer({
                        description: 'Number of the new created products',
                        examples: [7],
                      }),
                    ),
                    updatedCount: Type.Optional(
                      Type.Integer({
                        description: 'Number of the existing products updated',
                        examples: [5],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Products created and updated',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Create products in batch',
      description:
        'Create or update multiple ecommerce products in a single request. The `products` array accepts up to 100 product objects for creation (or up to 1000 when `updateEnabled` is `true` and the account has an increased limit). Each product requires a unique `id` and `name` (name is mandatory for creation only). When `updateEnabled` is `false`, all products are inserted as new; if any ID already exists, a `400` error is returned. When `updateEnabled` is `true`, existing products are updated and new ones are created via upsert. Duplicate IDs within the same request payload are rejected. The response returns the count of created and updated products.',
      tags: ['Ecommerce'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/:id',
    describeRoute({
      operationId: 'getProductInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetProductDetailsSchema)) },
          },
          description: 'Product details',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: "Product's id not found",
        },
      },
      summary: "Get a product's details",
      description:
        'Retrieve the full details of a single ecommerce product by its unique ID. The response includes the product name, price, SKU, URL, image URLs (original and thumbnails), categories, stock level, meta information, creation and modification timestamps, and deletion status. Returns a `404` error if no product matches the provided ID.',
      tags: ['Ecommerce'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products/:id/alerts/:type',
    describeRoute({
      operationId: 'createProductAlert',
      responses: {
        '204': { description: 'Product alert was created' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Product alert could not be created',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Product alerts is not allowed for this account',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Product ID not found',
        },
      },
      summary: 'Create a product alert for a contact',
      description:
        'Register a contact to receive an alert for a specific product event, such as `back_in_stock`. At least one contact identifier (`ext_id`, `email`, or `sms`) must be provided; when multiple are given, priority is `ext_id` > `email` > `sms`. Returns a `404` error if the product ID does not exist, and a `403` error if product alerts are not enabled for the account.',
      tags: ['Ecommerce'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), type: Type.Literal('back_in_stock') })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
