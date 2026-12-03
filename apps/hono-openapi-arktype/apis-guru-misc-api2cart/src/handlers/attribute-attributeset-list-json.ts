import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StoreAttributeGroupSchema } from '../components'

export const attributeAttributesetListJsonHandler = new Hono().get(
  '/attribute.attributeset.list.json',
  describeRoute({
    description: 'Get attribute_set list',
    operationId: 'AttributeAttributesetList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type(StoreAttributeGroupSchema).array(),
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
    tags: ['attribute'],
  }),
  validator(
    'query',
    type({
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
      'response_fields?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
