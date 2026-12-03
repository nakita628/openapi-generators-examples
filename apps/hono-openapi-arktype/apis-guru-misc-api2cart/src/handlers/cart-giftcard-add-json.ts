import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const cartGiftcardAddJsonHandler = new Hono().post(
  '/cart.giftcard.add.json',
  describeRoute({
    description: 'Create new gift card',
    operationId: 'CartGiftcardAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'code?': 'string', 'id?': 'string' }),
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
    tags: ['cart'],
  }),
  validator(
    'query',
    type({
      amount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'code?': 'string',
      'owner_email?': 'string',
      'recipient_email?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
