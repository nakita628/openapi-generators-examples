import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const accountCopyIndexHandler = new Hono().get(
  '/accountCopyIndex',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sourceIndexName: Schema.String,
        destinationAppID: Schema.String,
        destinationApiKey: Schema.String,
        destinationIndexName: Schema.String,
        batchSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
