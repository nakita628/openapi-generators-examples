import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const geocodeAddressHandler = new Hono().get(
  '/geocode-address',
  sValidator(
    'query',
    type({
      'address?': 'string',
      'house-number?': 'string',
      'street?': 'string',
      'city?': 'string',
      'county?': 'string',
      'state?': 'string',
      'postal-code?': 'string',
      'country-code?': 'string',
      'language-code?': 'string',
      'fuzzy-search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
