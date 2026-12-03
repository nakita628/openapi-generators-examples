import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const scheduleHandler = new Hono().get(
  '/schedule',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channelId: Schema.String,
        start: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('2015-05-05T00:00:00')),
        ),
        end: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('2015-05-06T00:00:00')),
        ),
        aliases: Schema.String.check(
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
