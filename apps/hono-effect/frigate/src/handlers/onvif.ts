import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const onvifHandler = new Hono().get(
  '/onvif/probe',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        host: Schema.optionalKey(Schema.String),
        port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(80))),
        username: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        password: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        test: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        auth_type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('basic'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
