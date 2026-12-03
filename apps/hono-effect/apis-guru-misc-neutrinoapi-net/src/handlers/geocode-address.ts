import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const geocodeAddressHandler = new Hono().get(
  '/geocode-address',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        address: Schema.optionalKey(Schema.String),
        'house-number': Schema.optionalKey(Schema.String),
        street: Schema.optionalKey(Schema.String),
        city: Schema.optionalKey(Schema.String),
        county: Schema.optionalKey(Schema.String),
        state: Schema.optionalKey(Schema.String),
        'postal-code': Schema.optionalKey(Schema.String),
        'country-code': Schema.optionalKey(Schema.String),
        'language-code': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
        'fuzzy-search': Schema.String.check(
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
