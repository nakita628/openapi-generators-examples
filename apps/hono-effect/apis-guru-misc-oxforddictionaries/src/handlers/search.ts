import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const searchHandler = new Hono()
  .get(
    '/search/:source_lang',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source_lang: Schema.Literals(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('eye'))),
          prefix: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          regions: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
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
  .get(
    '/search/:source_search_language/translations=:target_search_language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_search_language: Schema.Literals([
            'en',
            'es',
            'nso',
            'zu',
            'ms',
            'id',
            'tn',
            'ur',
            'de',
            'pt',
          ]),
          target_search_language: Schema.Literals([
            'es',
            'nso',
            'zu',
            'ms',
            'id',
            'tn',
            'ro',
            'de',
            'pt',
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('eye'))),
          prefix: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          regions: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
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
