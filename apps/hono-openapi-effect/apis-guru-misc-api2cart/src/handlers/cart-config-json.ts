import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const cartConfigJsonHandler = new Hono().get(
  '/cart.config.json',
  describeRoute({
    description: 'Get list of cart configs',
    operationId: 'CartConfig',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      db_prefix: Schema.optionalKey(Schema.String),
                      store_name: Schema.optionalKey(Schema.String),
                      store_url: Schema.optionalKey(Schema.String),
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
    tags: ['cart'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('store_name,store_url,db_prefix')),
        ),
        exclude: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
