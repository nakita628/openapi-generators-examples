import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ tracking_id: Schema.optionalKey(Schema.String) }),
                  ),
                  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  return_message: Schema.optionalKey(Schema.String),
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
  validator('json', Schema.toStandardSchemaV1(OrderShipmentTrackingAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
