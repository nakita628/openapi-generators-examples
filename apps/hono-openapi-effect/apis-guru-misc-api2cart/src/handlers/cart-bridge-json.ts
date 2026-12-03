import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const cartBridgeJsonHandler = new Hono().get(
  '/cart.bridge.json',
  describeRoute({
    description: 'Get bridge key and store key',
    operationId: 'CartBridge',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      bridge: Schema.optionalKey(Schema.String),
                      store_key: Schema.optionalKey(Schema.String),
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
    security: [{ api_key: [] }],
    tags: ['cart'],
  }),
  (c) => { throw new Error('Not implemented') },
)
