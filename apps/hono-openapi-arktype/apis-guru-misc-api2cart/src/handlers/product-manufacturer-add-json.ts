import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const productManufacturerAddJsonHandler = new Hono().post(
  '/product.manufacturer.add.json',
  describeRoute({
    description: 'Add manufacturer to store and assign to product',
    operationId: 'ProductManufacturerAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'manufacturer_id?': 'string' }),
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
  validator('query', type({ product_id: 'string', manufacturer: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
