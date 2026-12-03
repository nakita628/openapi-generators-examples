import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  categories: v.array(GetCategoryDetailsSchema),
                  count: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of categories'),
                    v.metadata({ examples: [17655] }),
                  ),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(100n),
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
        name: v.optional(v.string()),
        modifiedSince: v.optional(v.string()),
        createdSince: v.optional(v.string()),
        isDeleted: v.optional(v.string()),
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
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('ID of the category when a new category is created'),
                      v.metadata({ examples: ['CAT123'] }),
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
      v.object({
        deletedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
            ),
            v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('Unique Category ID as saved in the shop\n'),
          v.metadata({ examples: ['CAT123'] }),
        ),
        isDeleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description("category deleted from the shop's database"),
            v.metadata({ examples: [true] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
            ),
            v.metadata({ examples: ['Electronics'] }),
          ),
        ),
        updateEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Facilitate to update the existing category in the same request (updateEnabled = true)',
          ),
          v.metadata({ examples: [false] }),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('URL to the category'),
            v.metadata({ examples: ['http://mydomain.com/category/electronics'] }),
          ),
        ),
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
                v.partial(
                  v.object({
                    createdCount: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Number of the new created categories'),
                      v.metadata({ examples: [7] }),
                    ),
                    updatedCount: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Number of the existing categories updated'),
                      v.metadata({ examples: [5] }),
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
      v.object({
        categories: v.pipe(
          v.array(
            v.object({
              deletedAt: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                  ),
                  v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Unique Category ID as saved in the shop\n'),
                v.metadata({ examples: ['CAT123'] }),
              ),
              isDeleted: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description("category deleted from the shop's database"),
                  v.metadata({ examples: [true] }),
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                  ),
                  v.metadata({ examples: ['Electronics'] }),
                ),
              ),
              url: v.optional(
                v.pipe(
                  v.string(),
                  v.description('URL to the category'),
                  v.metadata({ examples: ['http://mydomain.com/category/electronics'] }),
                ),
              ),
            }),
          ),
          v.description('array of categories objects'),
        ),
        updateEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Facilitate to update the existing categories in the same request (updateEnabled = true)',
            ),
          ),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
