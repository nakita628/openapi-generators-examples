import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const entriesHandler = new Hono()
  .get(
    '/entries/:source_language/:word_id/sentences',
    sValidator(
      'param',
      v.object({
        source_language: v.picklist(['en', 'es']),
        word_id: v.optional(v.string(), 'ace'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id',
    sValidator(
      'param',
      v.object({
        source_lang: v.picklist(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
        word_id: v.optional(v.string(), 'ace'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/antonyms',
    sValidator(
      'param',
      v.object({ source_lang: v.literal('en'), word_id: v.optional(v.string(), 'ace') }),
    ),
    sValidator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/regions=:region',
    sValidator(
      'param',
      v.object({
        source_lang: v.literal('en'),
        word_id: v.optional(v.string(), 'ace'),
        region: v.picklist(['gb', 'us']),
      }),
    ),
    sValidator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/synonyms',
    sValidator(
      'param',
      v.object({ source_lang: v.literal('en'), word_id: v.optional(v.string(), 'ace') }),
    ),
    sValidator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/synonyms;antonyms',
    sValidator(
      'param',
      v.object({ source_lang: v.literal('en'), word_id: v.optional(v.string(), 'ace') }),
    ),
    sValidator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/:filters',
    sValidator(
      'param',
      v.object({
        source_lang: v.picklist(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
        word_id: v.optional(v.string(), 'ace'),
        filters: v.optional(v.string(), 'grammaticalFeatures=singular,past;lexicalCategory=noun'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_translation_language/:word_id/translations=:target_translation_language',
    sValidator(
      'param',
      v.object({
        source_translation_language: v.picklist([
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
        word_id: v.optional(v.string(), 'change'),
        target_translation_language: v.picklist([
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
    sValidator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
