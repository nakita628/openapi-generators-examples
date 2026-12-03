import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const productAttributeValueSetJsonHandler = new Hono().post(
  '/product.attribute.value.set.json',
  describeRoute({
    description: 'Set attribute value to product.',
    operationId: 'ProductAttributeValueSet',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({
                  'attribute_id?': 'string',
                  'product_id?': 'string',
                  'value_id?': 'string',
                }),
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
    type({
      product_id: 'string',
      'attribute_id?': 'string',
      'attribute_group_id?': 'string',
      'attribute_name?': 'string',
      'value?': 'string',
      'value_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lang_id?': 'string',
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
