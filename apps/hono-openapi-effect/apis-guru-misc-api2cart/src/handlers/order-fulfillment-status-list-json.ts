import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const orderFulfillmentStatusListJsonHandler = new Hono().get(
  '/order.fulfillment_status.list.json',
  describeRoute({
    description: 'Retrieve list of fulfillment statuses',
    operationId: 'OrderFulfillmentStatusList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      order_fulfillment_statuses: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                    }),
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
  (c) => { throw new Error('Not implemented') },
)
