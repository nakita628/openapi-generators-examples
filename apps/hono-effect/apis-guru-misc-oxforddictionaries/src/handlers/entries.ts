import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const entriesHandler = new Hono()
  .get(
    '/entries/:source_language/:word_id/sentences',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_language: Schema.Literals(['en', 'es']),
          word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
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
    '/entries/:source_lang/:word_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literals(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
          word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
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
    '/entries/:source_lang/:word_id/antonyms',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literal('en'),
          word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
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
    '/entries/:source_lang/:word_id/regions=:region',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literal('en'),
          word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
          region: Schema.Literals(['gb', 'us']),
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
    '/entries/:source_lang/:word_id/synonyms',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literal('en'),
          word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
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
    '/entries/:source_lang/:word_id/synonyms;antonyms',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literal('en'),
          word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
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
    '/entries/:source_lang/:word_id/:filters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literals(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
          word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
          filters: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('grammaticalFeatures=singular,past;lexicalCategory=noun'),
            ),
          ),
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
    '/entries/:source_translation_language/:word_id/translations=:target_translation_language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_translation_language: Schema.Literals([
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
          word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('change'))),
          target_translation_language: Schema.Literals([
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
