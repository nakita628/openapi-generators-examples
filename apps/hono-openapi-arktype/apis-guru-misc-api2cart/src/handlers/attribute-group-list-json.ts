import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StoreAttributeGroupSchema } from '../components'

export const attributeGroupListJsonHandler = new Hono().get(
  '/attribute.group.list.json',
  describeRoute({
    description: 'Get attribute group list',
    operationId: 'AttributeGroupList',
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
      'lang_id?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
      'attribute_set_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
