import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { GetCategoryDetailsSchema, ErrorModelResponse } from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      operationId: 'getCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    categories: [
                      {
                        createdAt: '2021-12-31T11:42:35.638Z',
                        id: 'C19',
                        isDeleted: true,
                        modifiedAt: '2022-03-03T14:48:31.867Z',
                        name: 'Food',
                        url: 'http://mydomain.com/category/food',
                      },
                      {
                        createdAt: '2021-12-31T11:42:35.638Z',
                        id: 'C20',
                        isDeleted: true,
                        modifiedAt: '2022-03-03T14:48:31.867Z',
                        name: 'clothing',
                        url: 'http://mydomain.com/category/clothing',
                      },
                    ],
                    count: 2,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    categories: Schema.Array(GetCategoryDetailsSchema),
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
                      .annotate({
                        description: 'Number of categories',
                        jsonSchemaExamples: [17655],
                      }),
                  }),
                ),
              ),
            },
          },
          description: 'All categories listed',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Return all your categories',
      description:
        'Retrieve a paginated list of all ecommerce categories stored in your Brevo account. Results are sorted by creation date in descending order by default, and can be filtered by category IDs, name, modification date, creation date, or deletion status. The response includes a `count` field with the total number of matching categories, and pagination defaults to 50 categories per page (maximum 100).',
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
            Schema.isLessThanOrEqualToBigInt(100n),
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
          name: Schema.optionalKey(Schema.String),
          modifiedSince: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
          isDeleted: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories',
    describeRoute({
      operationId: 'createUpdateCategory',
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
                        description: 'ID of the category when a new category is created',
                        jsonSchemaExamples: ['CAT123'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Category created',
        },
        '204': { content: {}, description: 'Category updated' },
        '400': ErrorModelResponse,
      },
      summary: 'Create/Update a category',
      description:
        'Create a new ecommerce category or update an existing one, identified by the mandatory `id` field. When `updateEnabled` is set to `false` (the default), the endpoint performs an insert and returns `201`; if the category ID already exists, a `400` error is returned. When `updateEnabled` is `true`, the endpoint performs an upsert, returning `201` for a new category or `204` when an existing category is updated. The `name` field is mandatory for creation but optional for updates.',
      tags: ['Ecommerce'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deletedAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
              jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
            }),
          ),
          id: Schema.String.annotate({
            description: 'Unique Category ID as saved in the shop\n',
            jsonSchemaExamples: ['CAT123'],
          }),
          isDeleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "category deleted from the shop's database",
              jsonSchemaExamples: [true],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
              jsonSchemaExamples: ['Electronics'],
            }),
          ),
          updateEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Facilitate to update the existing category in the same request (updateEnabled = true)',
            jsonSchemaExamples: [false],
          }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL to the category',
              jsonSchemaExamples: ['http://mydomain.com/category/electronics'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/batch',
    describeRoute({
      operationId: 'createUpdateBatchCategory',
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
                          description: 'Number of the new created categories',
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
                          description: 'Number of the existing categories updated',
                          jsonSchemaExamples: [5],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Category created and updated',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Create categories in batch',
      description:
        'Create or update multiple ecommerce categories in a single request. The `categories` array accepts up to 100 category objects, each requiring a unique `id`. When `updateEnabled` is `false` (the default), all categories are inserted as new; if any ID already exists, a `400` error is returned. When `updateEnabled` is `true`, existing categories are updated and new ones are created via upsert. Duplicate IDs within the same request payload are rejected. The response returns the count of created and updated categories.',
      tags: ['Ecommerce'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.Array(
            Schema.Struct({
              deletedAt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                  jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Unique Category ID as saved in the shop\n',
                jsonSchemaExamples: ['CAT123'],
              }),
              isDeleted: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "category deleted from the shop's database",
                  jsonSchemaExamples: [true],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                  jsonSchemaExamples: ['Electronics'],
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'URL to the category',
                  jsonSchemaExamples: ['http://mydomain.com/category/electronics'],
                }),
              ),
            }),
          ).annotate({ description: 'array of categories objects' }),
          updateEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Facilitate to update the existing categories in the same request (updateEnabled = true)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:id',
    describeRoute({
      operationId: 'getCategoryInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCategoryDetailsSchema)),
            },
          },
          description: 'Category details',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Get a category details',
      description:
        'Retrieve the full details of a single ecommerce category by its unique ID. The response includes the category name, URL, creation and modification timestamps, and deletion status. Returns a `404` error if no category matches the provided ID.',
      tags: ['Ecommerce'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
