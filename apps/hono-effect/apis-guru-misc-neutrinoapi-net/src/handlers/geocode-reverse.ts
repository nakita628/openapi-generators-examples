import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const geocodeReverseHandler = new Hono().get(
  '/geocode-reverse',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        latitude: Schema.String,
        longitude: Schema.String,
        'language-code': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
        zoom: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('address'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
