import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const searchHandler = new Hono()
  .get(
    '/search/:source_lang',
    sValidator('param', type({ source_lang: "'en' | 'es' | 'hi' | 'lv' | 'sw' | 'ta' | 'gu'" })),
    sValidator(
      'query',
      type({
        'q?': 'string',
        'prefix?': "'false' | 'true'",
        'regions?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:source_search_language/translations=:target_search_language',
    sValidator(
      'param',
      type({
        source_search_language:
          "'en' | 'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'de' | 'pt'",
        target_search_language: "'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ro' | 'de' | 'pt'",
      }),
    ),
    sValidator(
      'query',
      type({
        'q?': 'string',
        'prefix?': "'false' | 'true'",
        'regions?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
