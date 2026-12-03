import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const basketItemAddJsonHandler = new Hono().post(
  '/basket.item.add.json',
  describeRoute({
    description: 'Add item to basket',
    operationId: 'BasketItemAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'added?': 'boolean' }),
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
    tags: ['basket'],
  }),
  validator(
    'query',
    type({
      customer_id: 'string',
      product_id: 'string',
      'variant_id?': 'string',
      'quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
