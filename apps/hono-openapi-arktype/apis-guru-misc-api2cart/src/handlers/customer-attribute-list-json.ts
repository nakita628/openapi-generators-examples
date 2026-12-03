import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModelResponseCustomerAttributeListSchema } from '../components'

export const customerAttributeListJsonHandler = new Hono().get(
  '/customer.attribute.list.json',
  describeRoute({
    description: 'Get attributes for specific customer',
    operationId: 'CustomerAttributeList',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ModelResponseCustomerAttributeListSchema) },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['customer'],
  }),
  validator(
    'query',
    type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': 'string',
      customer_id: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
