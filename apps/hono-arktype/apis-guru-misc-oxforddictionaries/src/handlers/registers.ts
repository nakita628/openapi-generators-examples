import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const registersHandler = new Hono()
  .get(
    '/registers/:source_language',
    sValidator(
      'param',
      type({
        source_language:
          "'en' | 'es' | 'hi' | 'id' | 'lv' | 'ms' | 'sw' | 'ur' | 'de' | 'pt' | 'ta' | 'gu'",
      }),
    ),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registers/:source_register_language/:target_register_language',
    sValidator(
      'param',
      type({
        source_register_language: "'en' | 'es' | 'ms' | 'id' | 'ur' | 'de' | 'pt'",
        target_register_language:
          "'es' | 'en' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ro' | 'de' | 'pt'",
      }),
    ),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
