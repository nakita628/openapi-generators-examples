import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const docsHandler = new Hono().get(
  '/docs/schema/',
  sValidator(
    'query',
    type({
      'format?': "'json' | 'yaml'",
      'lang?': "'de' | 'en' | 'es' | 'et' | 'fi' | 'fr' | 'it' | 'lt' | 'lv' | 'pl' | 'ru' | 'sv'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
