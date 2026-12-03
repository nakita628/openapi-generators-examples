import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const cartListJsonHandler = new Hono().get(
  '/cart.list.json',
  describeRoute({
    deprecated: true,
    description: 'Get list of supported carts',
    operationId: 'CartList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      supported_carts: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            cart_id: Schema.optionalKey(Schema.String),
                            cart_name: Schema.optionalKey(Schema.String),
                            cart_versions: Schema.optionalKey(Schema.String),
                            params: Schema.optionalKey(Schema.Array(Schema.String)),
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
    security: [{ api_key: [] }],
    tags: ['cart'],
  }),
  (c) => { throw new Error('Not implemented') },
)
