import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(
                    v.object({
                      category: v.array(
                        v.partial(
                          v.object({ description: v.string(), id: v.string(), name: v.string() }),
                        ),
                      ),
                    }),
                  ),
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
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
    v.object({
      find_value: v.string(),
      find_where: v.optional(v.string(), 'name'),
      find_params: v.optional(v.string(), 'whole_words'),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
