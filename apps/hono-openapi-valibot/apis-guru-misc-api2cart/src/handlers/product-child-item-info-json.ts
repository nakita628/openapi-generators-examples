import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ChildSchema } from '../components'

export const productChildItemInfoJsonHandler = new Hono().get(
  '/product.child_item.info.json',
  describeRoute({
    description: 'Get child for specific product.',
    operationId: 'ProductChildItemInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: ChildSchema,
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
      params: v.optional(v.string(), 'force_all'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      product_id: v.string(),
      id: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      currency_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
