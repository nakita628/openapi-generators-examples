import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const categoryAssignJsonHandler = new Hono().post(
  '/category.assign.json',
  describeRoute({
    description: 'Assign category to product',
    operationId: 'CategoryAssign',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.object({}),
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
    v.object({ product_id: v.string(), category_id: v.string(), store_id: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
