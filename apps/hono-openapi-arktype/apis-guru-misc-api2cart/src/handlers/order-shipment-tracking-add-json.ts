import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OrderShipmentTrackingAddSchema } from '../components'

export const orderShipmentTrackingAddJsonHandler = new Hono().post(
  '/order.shipment.tracking.add.json',
  describeRoute({
    description: "Add order shipment's tracking info.",
    operationId: 'OrderShipmentTrackingAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'tracking_id?': 'string' }),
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
  validator('json', OrderShipmentTrackingAddSchema),
  (c) => { throw new Error('Not implemented') },
)
