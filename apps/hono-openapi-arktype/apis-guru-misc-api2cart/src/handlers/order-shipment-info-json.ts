import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModelResponseOrderShipmentListSchema } from '../components'

export const orderShipmentInfoJsonHandler = new Hono().get(
  '/order.shipment.info.json',
  describeRoute({
    description: 'Get information of shipment.',
    operationId: 'OrderShipmentInfo',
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
      id: 'string',
      order_id: 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
