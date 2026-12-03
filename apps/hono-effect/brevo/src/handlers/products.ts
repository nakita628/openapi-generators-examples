import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const productsHandler = new Hono()
  .get(
    '/products',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products/:id/alerts/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, type: Schema.Literal('back_in_stock') }),
      ),
    ),
    sValidator(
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
