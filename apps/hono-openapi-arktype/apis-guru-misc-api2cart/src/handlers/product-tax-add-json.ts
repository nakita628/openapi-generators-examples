import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProductTaxAddSchema } from '../components'

export const productTaxAddJsonHandler = new Hono().post(
  '/product.tax.add.json',
  describeRoute({
    description: 'Add tax class and tax rate to store and assign to product.',
    operationId: 'ProductTaxAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'tax_class_id?': 'string' }),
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
  validator('json', ProductTaxAddSchema),
  (c) => { throw new Error('Not implemented') },
)
