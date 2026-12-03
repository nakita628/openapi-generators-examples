import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const basicHandler = new Hono().get(
  '/basic/:format',
  sValidator('param', type({ format: "'json' | 'xml'" })),
  sValidator(
    'query',
    type({
      number: type('string').and(/^[0-9-+\(\)\s]*$/),
      'country?': type('string').and(/[A-Z]{2}/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
