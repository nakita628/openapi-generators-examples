import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModelResponseOrderAbandonedListSchema } from '../components'

export const orderAbandonedListJsonHandler = new Hono().get(
  '/order.abandoned.list.json',
  describeRoute({
    description: 'Get list of orders that were left by customers before completing the order.',
    operationId: 'OrderAbandonedList',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ModelResponseOrderAbandonedListSchema) },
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
      'created_to?': 'string',
      'created_from?': 'string',
      'modified_to?': 'string',
      'modified_from?': 'string',
      'skip_empty_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'store_id?': 'string',
      'page_cursor?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
