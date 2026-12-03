import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModelResponseOrderShipmentListSchema } from '../components'

export const orderShipmentListJsonHandler = new Hono().get(
  '/order.shipment.list.json',
  describeRoute({
    description: 'Get list of shipments by orders.',
    operationId: 'OrderShipmentList',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ModelResponseOrderShipmentListSchema) } },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['order'],
  }),
  validator(
    'query',
    type({
      order_id: 'string',
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
