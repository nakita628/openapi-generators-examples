import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const wordlistHandler = new Hono()
  .get(
    '/wordlist/:source_lang/:filters_advanced',
    sValidator(
      'param',
      type({
        source_lang: "'en' | 'es' | 'hi' | 'lv' | 'sw' | 'ta' | 'gu'",
        filters_advanced: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'exclude?': 'string',
        'exclude_senses?': 'string',
        'exclude_prime_senses?': 'string',
        'word_length?': 'string',
        'prefix?': 'string',
        'exact?': "'false' | 'true'",
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wordlist/:source_lang/:filters_basic',
    sValidator(
      'param',
      type({
        source_lang: "'en' | 'es' | 'hi' | 'lv' | 'sw' | 'ta' | 'gu'",
        filters_basic: 'string',
      }),
    ),
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
