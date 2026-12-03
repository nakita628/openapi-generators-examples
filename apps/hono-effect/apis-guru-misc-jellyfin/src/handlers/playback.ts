import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const playbackHandler = new Hono().get(
  '/Playback/BitrateTest',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(102400)))
          .annotate({ description: 'The bitrate. Defaults to 102400.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
