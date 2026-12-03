import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProductSchema } from '../components'

export const productVariantInfoJsonHandler = new Hono().get(
  '/product.variant.info.json',
  describeRoute({
    description: 'Get variant info.',
    operationId: 'ProductVariantInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': ProductSchema,
                'return_code?': 'number.integer',
                'return_message?': 'string',
              }),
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
    type({ 'params?': 'string', 'exclude?': 'string', id: 'string', 'store_id?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
