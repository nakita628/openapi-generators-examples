import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const registersHandler = new Hono()
  .get(
    '/registers/:source_language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_language: Schema.Literals([
            'en',
            'es',
            'hi',
            'id',
            'lv',
            'ms',
            'sw',
            'ur',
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
  .get(
    '/registers/:source_register_language/:target_register_language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_register_language: Schema.Literals(['en', 'es', 'ms', 'id', 'ur', 'de', 'pt']),
          target_register_language: Schema.Literals([
            'es',
            'en',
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
