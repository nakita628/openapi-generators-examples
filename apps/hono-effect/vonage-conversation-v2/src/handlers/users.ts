import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const usersHandler = new Hono().get(
  '/users',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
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
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        order: Schema.Literals(['asc', 'desc']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('asc')),
        ),
        cursor: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
