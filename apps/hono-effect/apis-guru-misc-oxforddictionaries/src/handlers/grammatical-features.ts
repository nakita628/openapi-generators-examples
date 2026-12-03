import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const grammaticalFeaturesHandler = new Hono().get(
  '/grammaticalFeatures/:source_language',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        source_language: Schema.Literals([
          'en',
          'es',
          'lv',
          'nso',
          'zu',
          'ms',
          'tn',
          'ur',
          'hi',
          'sw',
          'de',
          'pt',
          'ta',
          'gu',
        ]),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
        app_key: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
