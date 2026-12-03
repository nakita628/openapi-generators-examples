import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const customerCountJsonHandler = new Hono().get(
  '/customer.count.json',
  describeRoute({
    description: 'Get number of customers from store.',
    operationId: 'CustomerCount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      customers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
    tags: ['customer'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        group_id: Schema.optionalKey(Schema.String),
        created_from: Schema.optionalKey(Schema.String),
        created_to: Schema.optionalKey(Schema.String),
        modified_from: Schema.optionalKey(Schema.String),
        modified_to: Schema.optionalKey(Schema.String),
        store_id: Schema.optionalKey(Schema.String),
        customer_list_id: Schema.optionalKey(Schema.String),
        avail: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
