import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const searchSuggestHandler = new Hono().get(
  '/search-suggest',
  sValidator(
    'query',
    type({
      q: 'string',
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
