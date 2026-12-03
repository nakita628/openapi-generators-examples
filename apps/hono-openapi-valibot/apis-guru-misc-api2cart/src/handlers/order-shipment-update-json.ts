import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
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
