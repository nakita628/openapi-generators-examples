import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const entriesHandler = new Hono()
  .get(
    '/entries/:source_language/:word_id/sentences',
    sValidator('param', type({ source_language: "'en' | 'es'", word_id: 'string' })),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id',
    sValidator(
      'param',
      type({
        source_lang: "'en' | 'es' | 'lv' | 'hi' | 'sw' | 'ta' | 'gu' | 'fr'",
        word_id: 'string',
      }),
    ),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/antonyms',
    sValidator('param', type({ source_lang: "'en'", word_id: 'string' })),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/regions=:region',
    sValidator('param', type({ source_lang: "'en'", word_id: 'string', region: "'gb' | 'us'" })),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/synonyms',
    sValidator('param', type({ source_lang: "'en'", word_id: 'string' })),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/synonyms;antonyms',
    sValidator('param', type({ source_lang: "'en'", word_id: 'string' })),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_lang/:word_id/:filters',
    sValidator(
      'param',
      type({
        source_lang: "'en' | 'es' | 'lv' | 'hi' | 'sw' | 'ta' | 'gu' | 'fr'",
        word_id: 'string',
        filters: 'string',
      }),
    ),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entries/:source_translation_language/:word_id/translations=:target_translation_language',
    sValidator(
      'param',
      type({
        source_translation_language:
          "'en' | 'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'de' | 'pt'",
        word_id: 'string',
        target_translation_language:
          "'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ro' | 'de' | 'pt'",
      }),
    ),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
