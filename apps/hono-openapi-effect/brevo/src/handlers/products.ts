import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorModelSchema, GetProductDetailsSchema, ErrorModelResponse } from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({ description: 'Number of products', jsonSchemaExamples: [17655] }),
                    products: Schema.Array(GetProductDetailsSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          'price[lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'price[gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'price[lt]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'price[gt]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'price[eq]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'price[ne]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'alternativePrice[lte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'alternativePrice[gte]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'alternativePrice[lt]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'alternativePrice[gt]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'alternativePrice[eq]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          'alternativePrice[ne]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          categories: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          modifiedSince: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
          sortByField: Schema.optionalKey(Schema.Literals(['created_at', 'name', 'price', 'id'])),
          isDeleted: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'ID of the product when a new product is created',
                        jsonSchemaExamples: ['P11'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Brand of the product', jsonSchemaExamples: ['Adidas'] }),
          ),
          categories: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Category ID-s of the product' }),
          ),
          deletedAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
              jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 3000, {
                expected: 'a string of at most 3000 characters',
              }),
            ).annotate({
              description: 'Description of the product',
              jsonSchemaExamples: ['Shoes for sports'],
            }),
          ),
          id: Schema.String.annotate({
            description: 'Product ID for which you requested the details',
            jsonSchemaExamples: ['P11'],
          }),
          imageUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Absolute URL to the cover image of the product',
              jsonSchemaExamples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
            }),
          ),
          isDeleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "product deleted from the shop's database",
              jsonSchemaExamples: [true],
            }),
          ),
          metaInfo: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]),
            ).annotate({
              description:
                'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
              jsonSchemaExamples: [{ brand: 'addidas', description: 'Shoes for sports' }],
            }),
          ),
          name: Schema.String.annotate({
            description:
              '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
            jsonSchemaExamples: ['Iphone 11'],
          }),
          parentId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Parent product id of the product' }),
          ),
          price: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Price of the product' }),
          ),
          alternativePrice: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Alternative price of the product' }),
          ),
          sku: Schema.optionalKey(
            Schema.String.annotate({ description: 'Product identifier from the shop' }),
          ),
          stock: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Current stock value of the product from the shop's database",
              jsonSchemaExamples: [100],
            }),
          ),
          updateEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Facilitate to update the existing product in the same request (updateEnabled = true)',
            jsonSchemaExamples: [false],
          }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL to the product',
              jsonSchemaExamples: ['http://mydomain.com/product/electronics/product1'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    createdCount: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of the new created products',
                          jsonSchemaExamples: [7],
                        }),
                    ),
                    updatedCount: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of the existing products updated',
                          jsonSchemaExamples: [5],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          products: Schema.Array(
            Schema.Struct({
              brand: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 128, {
                    expected: 'a string of at most 128 characters',
                  }),
                ).annotate({ description: 'Brand of the product', jsonSchemaExamples: ['Adidas'] }),
              ),
              categories: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Category ID-s of the product',
                }),
              ),
              deletedAt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
                  jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 3000, {
                    expected: 'a string of at most 3000 characters',
                  }),
                ).annotate({
                  description: 'Description of the product',
                  jsonSchemaExamples: ['Shoes for sports'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Product ID for which you requested the details',
                jsonSchemaExamples: ['P11'],
              }),
              imageUrl: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Absolute URL to the cover image of the product',
                  jsonSchemaExamples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
                }),
              ),
              isDeleted: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "product deleted from the shop's database",
                  jsonSchemaExamples: [true],
                }),
              ),
              metaInfo: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]),
                ).annotate({
                  description:
                    'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
                  jsonSchemaExamples: [{ brand: 'addidas', description: 'Shoes for sports' }],
                }),
              ),
              name: Schema.String.annotate({
                description:
                  '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
                jsonSchemaExamples: ['Iphone 11'],
              }),
              parentId: Schema.optionalKey(
                Schema.String.annotate({ description: 'Parent product id of the product' }),
              ),
              price: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Price of the product' }),
              ),
              alternativePrice: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Alternative price of the product' }),
              ),
              sku: Schema.optionalKey(
                Schema.String.annotate({ description: 'Product identifier from the shop' }),
              ),
              stock: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "Current stock value of the product from the shop's database",
                  jsonSchemaExamples: [100],
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'URL to the product',
                  jsonSchemaExamples: ['http://mydomain.com/product/electronics/product1'],
                }),
              ),
            }),
          ).annotate({ description: 'array of products objects' }),
          updateEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetProductDetailsSchema)),
            },
          },
          description: 'Product details',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: "Product's id not found",
        },
      },
      summary: "Get a product's details",
      description:
        'Retrieve the full details of a single ecommerce product by its unique ID. The response includes the product name, price, SKU, URL, image URLs (original and thumbnails), categories, stock level, meta information, creation and modification timestamps, and deletion status. Returns a `404` error if no product matches the provided ID.',
      tags: ['Ecommerce'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Product alert could not be created',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Product alerts is not allowed for this account',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, type: Schema.Literal('back_in_stock') }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactIdentifiers: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Email address of the contact',
                  jsonSchemaExamples: ['elly@example.com'],
                }),
              ),
              ext_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Contact ID in your system',
                  jsonSchemaExamples: ['ExternalId'],
                }),
              ),
              sms: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Sms of the contact',
                  jsonSchemaExamples: ['+91xxxxxxxxxx'],
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
