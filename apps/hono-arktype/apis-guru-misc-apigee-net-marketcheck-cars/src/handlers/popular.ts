import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const popularHandler = new Hono().get(
  '/popular/cars',
  sValidator(
    'query',
    type({
      'api_key?': 'string',
      'state?': 'string',
      'city_state?': 'string',
      car_type: "'new' | 'used'",
      'country?': "'us' | 'ca' | 'US' | 'CA'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
