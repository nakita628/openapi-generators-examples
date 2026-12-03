import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  result: v.partial(v.object({ shipment_id: v.string() })),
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
  validator('json', OrderShipmentAddSchema),
  (c) => { throw new Error('Not implemented') },
)
