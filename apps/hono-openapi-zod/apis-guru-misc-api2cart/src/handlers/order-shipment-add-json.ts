import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OrderShipmentAddSchema } from '../components'

export const orderShipmentAddJsonHandler = new Hono().post(
  '/order.shipment.add.json',
  describeRoute({
    description: 'Add a shipment to the order.',
    operationId: 'OrderShipmentAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ shipment_id: z.string().exactOptional() }).exactOptional(),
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
  validator('json', OrderShipmentAddSchema),
  (c) => { throw new Error('Not implemented') },
)
