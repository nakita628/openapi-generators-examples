import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OrderSchema } from '../components'

export const orderFindJsonHandler = new Hono().get(
  '/order.find.json',
  describeRoute({
    deprecated: true,
    description:
      'This method is deprecated and won\'t be supported in the future. Please use "order.list" instead.',
    operationId: 'OrderFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'order?': type(OrderSchema).array() }),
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
    tags: ['order'],
  }),
  validator(
    'query',
    type({
      'customer_id?': 'string',
      'customer_email?': 'string',
      'order_status?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'exclude?': 'string',
      'created_to?': 'string',
      'created_from?': 'string',
      'modified_to?': 'string',
      'modified_from?': 'string',
      'financial_status?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
