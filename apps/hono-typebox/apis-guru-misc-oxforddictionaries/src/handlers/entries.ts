import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const entriesHandler = new Hono()
  .get(
    '/entries/:source_language/:word_id/sentences',
    tbValidator(
      'param',
      Type.Object({
        source_language: Type.Union([Type.Literal('en'), Type.Literal('es')]),
        word_id: Type.Optional(Type.String({ default: 'ace' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id',
    tbValidator(
      'param',
      Type.Object({
        source_lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('lv'),
          Type.Literal('hi'),
          Type.Literal('sw'),
          Type.Literal('ta'),
          Type.Literal('gu'),
          Type.Literal('fr'),
        ]),
        word_id: Type.Optional(Type.String({ default: 'ace' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/antonyms',
    tbValidator(
      'param',
      Type.Object({
        source_lang: Type.Literal('en'),
        word_id: Type.Optional(Type.String({ default: 'ace' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/regions=:region',
    tbValidator(
      'param',
      Type.Object({
        source_lang: Type.Literal('en'),
        word_id: Type.Optional(Type.String({ default: 'ace' })),
        region: Type.Union([Type.Literal('gb'), Type.Literal('us')]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/synonyms',
    tbValidator(
      'param',
      Type.Object({
        source_lang: Type.Literal('en'),
        word_id: Type.Optional(Type.String({ default: 'ace' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/synonyms;antonyms',
    tbValidator(
      'param',
      Type.Object({
        source_lang: Type.Literal('en'),
        word_id: Type.Optional(Type.String({ default: 'ace' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/:filters',
    tbValidator(
      'param',
      Type.Object({
        source_lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('lv'),
          Type.Literal('hi'),
          Type.Literal('sw'),
          Type.Literal('ta'),
          Type.Literal('gu'),
          Type.Literal('fr'),
        ]),
        word_id: Type.Optional(Type.String({ default: 'ace' })),
        filters: Type.Optional(
          Type.String({ default: 'grammaticalFeatures=singular,past;lexicalCategory=noun' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_translation_language/:word_id/translations=:target_translation_language',
    tbValidator(
      'param',
      Type.Object({
        source_translation_language: Type.Union([
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('nso'),
          Type.Literal('zu'),
          Type.Literal('ms'),
          Type.Literal('id'),
          Type.Literal('tn'),
          Type.Literal('ur'),
          Type.Literal('de'),
          Type.Literal('pt'),
        ]),
        word_id: Type.Optional(Type.String({ default: 'change' })),
        target_translation_language: Type.Union([
          Type.Literal('es'),
          Type.Literal('nso'),
          Type.Literal('zu'),
          Type.Literal('ms'),
          Type.Literal('id'),
          Type.Literal('tn'),
          Type.Literal('ro'),
          Type.Literal('de'),
          Type.Literal('pt'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
