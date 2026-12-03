import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const inflectionsHandler = new Hono().get(
  '/inflections/:source_lang/:word_id/:filters',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        source_lang: Schema.Literals(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
        filters: Schema.String.pipe(
          Schema.withDecodingDefaultType(
            Effect.succeed('grammaticalFeatures=singular,past;lexicalCategory=noun'),
          ),
        ),
        word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('swimming'))),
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
