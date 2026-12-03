import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const getDealersByRegionHandler = new Hono().get(
  '/getDealersByRegion',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        jwt: Schema.String,
        regionName: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
        ),
        page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
