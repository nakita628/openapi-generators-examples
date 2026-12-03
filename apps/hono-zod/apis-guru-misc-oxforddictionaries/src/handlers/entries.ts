import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const entriesHandler = new Hono()
  .get(
    '/entries/:source_language/:word_id/sentences',
    sValidator(
      'param',
      z.object({ source_language: z.enum(['en', 'es']), word_id: z.string().default('ace') }),
    ),
    sValidator(
      'header',
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id',
    sValidator(
      'param',
      z.object({
        source_lang: z.enum(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
        word_id: z.string().default('ace'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/antonyms',
    sValidator(
      'param',
      z.object({ source_lang: z.literal('en'), word_id: z.string().default('ace') }),
    ),
    sValidator(
      'header',
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/regions=:region',
    sValidator(
      'param',
      z.object({
        source_lang: z.literal('en'),
        word_id: z.string().default('ace'),
        region: z.enum(['gb', 'us']),
      }),
    ),
    sValidator(
      'header',
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/synonyms',
    sValidator(
      'param',
      z.object({ source_lang: z.literal('en'), word_id: z.string().default('ace') }),
    ),
    sValidator(
      'header',
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/synonyms;antonyms',
    sValidator(
      'param',
      z.object({ source_lang: z.literal('en'), word_id: z.string().default('ace') }),
    ),
    sValidator(
      'header',
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/:filters',
    sValidator(
      'param',
      z.object({
        source_lang: z.enum(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
        word_id: z.string().default('ace'),
        filters: z.string().default('grammaticalFeatures=singular,past;lexicalCategory=noun'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_translation_language/:word_id/translations=:target_translation_language',
    sValidator(
      'param',
      z.object({
        source_translation_language: z.enum([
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
        word_id: z.string().default('change'),
        target_translation_language: z.enum([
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
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
