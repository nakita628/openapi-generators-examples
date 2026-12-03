import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  categories: type(GetCategoryDetailsSchema).array(),
                  count: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of categories'),
                }),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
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
        'name?': 'string',
        'modifiedSince?': 'string',
        'createdSince?': 'string',
        'isDeleted?': 'string',
      }),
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
                type({
                  'id?': type('string').describe(
                    'ID of the category when a new category is created',
                  ),
                }),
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
      type({
        'deletedAt?': type('string').describe(
          "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
        ),
        id: type('string').describe('Unique Category ID as saved in the shop\n'),
        'isDeleted?': type('boolean').describe("category deleted from the shop's database"),
        'name?': type('string').describe(
          '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
        ),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing category in the same request (updateEnabled = true)',
        ),
        'url?': type('string').describe('URL to the category'),
      }),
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
                type({
                  'createdCount?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of the new created categories'),
                  'updatedCount?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of the existing categories updated'),
                }),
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
      type({
        categories: type(
          type({
            'deletedAt?': type('string').describe(
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
            ),
            id: type('string').describe('Unique Category ID as saved in the shop\n'),
            'isDeleted?': type('boolean').describe("category deleted from the shop's database"),
            'name?': type('string').describe(
              '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
            ),
            'url?': type('string').describe('URL to the category'),
          }),
        )
          .array()
          .describe('array of categories objects'),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing categories in the same request (updateEnabled = true)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:id',
    describeRoute({
      operationId: 'getCategoryInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetCategoryDetailsSchema) } },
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
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
