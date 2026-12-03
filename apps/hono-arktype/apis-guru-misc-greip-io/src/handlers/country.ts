import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const countryHandler = new Hono().get(
  '/Country',
  sValidator(
    'query',
    type({
      key: 'string',
      CountryCode: 'string',
      'params?': 'string',
      'lang?': 'string',
      'format?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
