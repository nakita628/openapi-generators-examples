import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ shipment_id: Schema.optionalKey(Schema.String) }),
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
  validator('json', Schema.toStandardSchemaV1(OrderShipmentAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
