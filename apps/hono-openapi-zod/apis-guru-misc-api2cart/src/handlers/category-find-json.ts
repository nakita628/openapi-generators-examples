import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const categoryFindJsonHandler = new Hono().get(
  '/category.find.json',
  describeRoute({
    description: 'Search category in store. "Laptop" is specified here by default.',
    operationId: 'CategoryFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({
                    category: z
                      .array(
                        z.object({
                          description: z.string().exactOptional(),
                          id: z.string().exactOptional(),
                          name: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['category'],
  }),
  validator(
    'query',
    z.object({
      find_value: z.string(),
      find_where: z.string().default('name').exactOptional(),
      find_params: z.string().default('whole_words').exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
