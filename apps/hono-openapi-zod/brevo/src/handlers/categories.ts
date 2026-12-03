import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  categories: z.array(GetCategoryDetailsSchema),
                  count: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of categories', examples: [17655] }),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        isDeleted: z.string().exactOptional(),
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
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'ID of the category when a new category is created',
                      examples: ['CAT123'],
                    })
                    .exactOptional(),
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
      z.object({
        deletedAt: z
          .string()
          .meta({
            description:
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
            examples: ['2017-05-12T12:30:00Z'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Unique Category ID as saved in the shop\n', examples: ['CAT123'] }),
        isDeleted: z
          .boolean()
          .meta({ description: "category deleted from the shop's database", examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
            examples: ['Electronics'],
          })
          .exactOptional(),
        updateEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Facilitate to update the existing category in the same request (updateEnabled = true)',
            examples: [false],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'URL to the category',
            examples: ['http://mydomain.com/category/electronics'],
          })
          .exactOptional(),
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
                z.object({
                  createdCount: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of the new created categories', examples: [7] })
                    .exactOptional(),
                  updatedCount: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of the existing categories updated',
                      examples: [5],
                    })
                    .exactOptional(),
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
      z.object({
        categories: z
          .array(
            z.object({
              deletedAt: z
                .string()
                .meta({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                  examples: ['2017-05-12T12:30:00Z'],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'Unique Category ID as saved in the shop\n',
                  examples: ['CAT123'],
                }),
              isDeleted: z
                .boolean()
                .meta({
                  description: "category deleted from the shop's database",
                  examples: [true],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                  examples: ['Electronics'],
                })
                .exactOptional(),
              url: z
                .string()
                .meta({
                  description: 'URL to the category',
                  examples: ['http://mydomain.com/category/electronics'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'array of categories objects' }),
        updateEnabled: z
          .boolean()
          .meta({
            description:
              'Facilitate to update the existing categories in the same request (updateEnabled = true)',
          })
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
