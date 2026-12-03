import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ModelResponseCustomerGroupListSchema } from '../components'

export const customerGroupListJsonHandler = new Hono().get(
  '/customer.group.list.json',
  describeRoute({
    description: 'Get list of customers groups.',
    operationId: 'CustomerGroupList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModelResponseCustomerGroupListSchema)),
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
        page_cursor: Schema.optionalKey(Schema.String),
        start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        store_id: Schema.optionalKey(Schema.String),
        lang_id: Schema.optionalKey(Schema.String),
        group_ids: Schema.optionalKey(Schema.String),
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('id,name,additional_fields')),
        ),
        exclude: Schema.optionalKey(Schema.String),
        response_fields: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
