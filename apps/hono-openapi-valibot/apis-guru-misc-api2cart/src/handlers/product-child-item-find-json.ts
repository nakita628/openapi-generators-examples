import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const productChildItemFindJsonHandler = new Hono().get(
  '/product.child_item.find.json',
  describeRoute({
    description:
      'Search product child item (bundled item or configurable product variant) in store catalog.',
    operationId: 'ProductChildItemFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ children: v.any() })),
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
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
