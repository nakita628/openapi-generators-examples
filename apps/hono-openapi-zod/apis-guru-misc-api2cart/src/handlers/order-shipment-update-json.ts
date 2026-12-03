import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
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
  validator('json', OrderShipmentUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
