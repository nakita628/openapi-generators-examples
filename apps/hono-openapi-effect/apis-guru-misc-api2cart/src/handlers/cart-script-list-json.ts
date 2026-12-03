import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ModelResponseCartScriptListSchema } from '../components'

export const cartScriptListJsonHandler = new Hono().get(
  '/cart.script.list.json',
  describeRoute({
    description: 'Get scripts installed to the storefront',
    operationId: 'CartScriptList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModelResponseCartScriptListSchema)),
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
        created_from: Schema.optionalKey(Schema.String),
        created_to: Schema.optionalKey(Schema.String),
        modified_from: Schema.optionalKey(Schema.String),
        modified_to: Schema.optionalKey(Schema.String),
        script_ids: Schema.optionalKey(Schema.String),
        store_id: Schema.optionalKey(Schema.String),
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('id,name,description')),
        ),
        response_fields: Schema.optionalKey(Schema.String),
        exclude: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
