import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const usersHandler = new Hono().get(
  '/users/:username/interests/follow',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ username: Schema.String.check(Schema.isPattern(/(?!^\d+$)^.+$/)) }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        bookmark: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(250))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
