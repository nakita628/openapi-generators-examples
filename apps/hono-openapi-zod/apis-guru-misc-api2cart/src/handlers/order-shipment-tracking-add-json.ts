import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                result: z.object({ tracking_id: z.string().exactOptional() }).exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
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
