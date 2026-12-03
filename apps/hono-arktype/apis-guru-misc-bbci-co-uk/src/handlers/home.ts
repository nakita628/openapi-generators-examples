import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const homeHandler = new Hono().get(
  '/home/highlights',
  sValidator(
    'query',
    type({
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
      'mixin?': "'live' | 'promotions'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
