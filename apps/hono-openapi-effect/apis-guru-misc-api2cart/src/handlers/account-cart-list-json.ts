import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const accountCartListJsonHandler = new Hono().get(
  '/account.cart.list.json',
  describeRoute({
    description: 'Get list of carts.',
    operationId: 'AccountCartList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      carts: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            cart_id: Schema.optionalKey(Schema.String),
                            id: Schema.optionalKey(Schema.String),
                            store_key: Schema.optionalKey(Schema.String),
                            total_calls: Schema.optionalKey(Schema.String),
                            url: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                      carts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
    tags: ['account'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('force_all'))),
        exclude: Schema.optionalKey(Schema.String),
        request_from_date: Schema.optionalKey(Schema.String),
        request_to_date: Schema.optionalKey(Schema.String),
        store_url: Schema.optionalKey(Schema.String),
        store_key: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
