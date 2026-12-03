import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const productFindJsonHandler = new Hono().get(
  '/product.find.json',
  describeRoute({
    description: 'Search product in store catalog. "Apple" is specified here by default.',
    operationId: 'ProductFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(
                    v.object({
                      product: v.array(
                        v.partial(
                          v.object({
                            description: v.string(),
                            id: v.string(),
                            name: v.string(),
                            price: v.number(),
                          }),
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
    tags: ['product'],
  }),
  validator(
    'query',
    v.object({
      find_value: v.string(),
      find_where: v.optional(v.string(), 'name'),
      find_params: v.optional(v.string(), 'whole_words'),
      find_what: v.optional(v.string(), 'product'),
      lang_id: v.optional(v.string()),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
