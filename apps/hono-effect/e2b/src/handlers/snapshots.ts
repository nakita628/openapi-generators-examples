import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const snapshotsHandler = new Hono().get(
  '/snapshots',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sandboxID: Schema.optionalKey(
          Schema.String.annotate({ description: 'Filter snapshots by source sandbox ID' }),
        ),
        name: Schema.optionalKey(Schema.String),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
