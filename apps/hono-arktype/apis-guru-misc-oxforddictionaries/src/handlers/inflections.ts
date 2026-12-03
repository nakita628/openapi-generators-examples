import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const inflectionsHandler = new Hono().get(
  '/inflections/:source_lang/:word_id/:filters',
  sValidator(
    'param',
    type({
      source_lang: "'en' | 'es' | 'hi' | 'nso' | 'tn' | 'zu' | 'de' | 'pt'",
      filters: 'string',
      word_id: 'string',
    }),
  ),
  sValidator('header', type({ app_id: 'string', app_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
