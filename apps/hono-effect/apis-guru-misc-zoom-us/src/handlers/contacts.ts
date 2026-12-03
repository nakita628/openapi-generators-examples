import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const contactsHandler = new Hono().get(
  '/contacts',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        search_key: Schema.String,
        query_presence_status: Schema.optionalKey(Schema.String),
        page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(25))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        next_page_token: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
