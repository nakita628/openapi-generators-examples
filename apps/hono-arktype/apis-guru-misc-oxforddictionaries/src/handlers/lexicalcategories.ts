import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const lexicalcategoriesHandler = new Hono().get(
  '/lexicalcategories/:language',
  sValidator(
    'param',
    type({
      language:
        "'es' | 'en' | 'lv' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'hi' | 'sw' | 'ro' | 'de' | 'pt' | 'ta' | 'gu'",
    }),
  ),
  sValidator('header', type({ app_id: 'string', app_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
