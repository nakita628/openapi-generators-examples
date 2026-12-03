import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get(
    '/v1/tax/countrycode',
    sValidator(
      'query',
      type({
        'domain?': 'string',
        'country_code?': 'string',
        'filter?': 'string',
        'zip?': 'string',
        'product_codes[]?': 'string',
        'province ?': 'string',
        'date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tax/ip',
    sValidator(
      'query',
      type({
        'domain?': 'string',
        'ip?': 'string',
        'filter?': 'string',
        'zip?': 'string',
        'product_code?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
