import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OrderShipmentUpdateSchema } from '../components'

export const orderShipmentUpdateJsonHandler = new Hono().put(
  '/order.shipment.update.json',
  describeRoute({
    description: "Update order's shipment information.",
    operationId: 'OrderShipmentUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'updated_items?': 'number.integer' }),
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
  validator('json', OrderShipmentUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
