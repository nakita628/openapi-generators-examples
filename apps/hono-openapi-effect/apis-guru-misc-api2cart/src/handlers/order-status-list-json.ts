import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const orderStatusListJsonHandler = new Hono().get(
  '/order.status.list.json',
  describeRoute({
    description: 'Retrieve list of statuses',
    operationId: 'OrderStatusList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      cart_order_statuses: Schema.optionalKey(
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
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ store_id: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
