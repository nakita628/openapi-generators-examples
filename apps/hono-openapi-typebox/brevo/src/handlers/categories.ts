import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetCategoryDetailsSchema, ErrorModelResponse } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    categories: Type.Array(GetCategoryDetailsSchema),
                    count: Type.Integer({ description: 'Number of categories', examples: [17655] }),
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
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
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
          name: Type.Optional(Type.String()),
          modifiedSince: Type.Optional(Type.String()),
          createdSince: Type.Optional(Type.String()),
          isDeleted: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'ID of the category when a new category is created',
                        examples: ['CAT123'],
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
      toStandardSchemaV1(
        Type.Object({
          deletedAt: Type.Optional(
            Type.String({
              description:
                "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
              examples: ['2017-05-12T12:30:00Z'],
            }),
          ),
          id: Type.String({
            description: 'Unique Category ID as saved in the shop\n',
            examples: ['CAT123'],
          }),
          isDeleted: Type.Optional(
            Type.Boolean({
              description: "category deleted from the shop's database",
              examples: [true],
            }),
          ),
          name: Type.Optional(
            Type.String({
              description:
                '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
              examples: ['Electronics'],
            }),
          ),
          updateEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Facilitate to update the existing category in the same request (updateEnabled = true)',
              examples: [false],
              default: false,
            }),
          ),
          url: Type.Optional(
            Type.String({
              description: 'URL to the category',
              examples: ['http://mydomain.com/category/electronics'],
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
                toStandardSchemaV1(
                  Type.Object({
                    createdCount: Type.Optional(
                      Type.Integer({
                        description: 'Number of the new created categories',
                        examples: [7],
                      }),
                    ),
                    updatedCount: Type.Optional(
                      Type.Integer({
                        description: 'Number of the existing categories updated',
                        examples: [5],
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
      toStandardSchemaV1(
        Type.Object({
          categories: Type.Array(
            Type.Object({
              deletedAt: Type.Optional(
                Type.String({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                  examples: ['2017-05-12T12:30:00Z'],
                }),
              ),
              id: Type.String({
                description: 'Unique Category ID as saved in the shop\n',
                examples: ['CAT123'],
              }),
              isDeleted: Type.Optional(
                Type.Boolean({
                  description: "category deleted from the shop's database",
                  examples: [true],
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description:
                    '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                  examples: ['Electronics'],
                }),
              ),
              url: Type.Optional(
                Type.String({
                  description: 'URL to the category',
                  examples: ['http://mydomain.com/category/electronics'],
                }),
              ),
            }),
            { description: 'array of categories objects' },
          ),
          updateEnabled: Type.Optional(
            Type.Boolean({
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
            'application/json': { schema: resolver(toStandardSchemaV1(GetCategoryDetailsSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
