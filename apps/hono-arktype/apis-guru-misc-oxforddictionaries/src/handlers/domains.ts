import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const domainsHandler = new Hono()
  .get(
    '/domains/:source_domains_language/:target_domains_language',
    sValidator(
      'param',
      type({
        source_domains_language: "'en' | 'es' | 'nso' | 'zu' | 'ur' | 'de' | 'pt'",
        target_domains_language: "'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ro' | 'de' | 'pt'",
      }),
    ),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:source_language',
    sValidator(
      'param',
      type({
        source_language:
          "'en' | 'es' | 'nso' | 'zu' | 'hi' | 'sw' | 'ur' | 'de' | 'pt' | 'ta' | 'gu'",
      }),
    ),
    sValidator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
