import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const statsHandler = new Hono().get(
  '/stats/car',
  sValidator(
    'query',
    type({
      'api_key?': 'string',
      'country?': "'us' | 'ca'",
      'car_type?': "'new' | 'used'",
      'ymm?': 'string',
      'ymmt?': 'string',
      'taxonomy_vin?': 'string',
      'vin?': 'string',
      'state?': 'string',
      'city_state?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
