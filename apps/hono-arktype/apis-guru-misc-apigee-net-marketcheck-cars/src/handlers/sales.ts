import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const salesHandler = new Hono().get(
  '/sales/car',
  sValidator(
    'query',
    type({
      'api_key?': 'string',
      'car_type?': "'new' | 'used'",
      'make?': 'string',
      'mm?': 'string',
      'ymm?': 'string',
      'ymmt?': 'string',
      'taxonomy_vin?': 'string',
      'state?': 'string',
      'city_state?': 'string',
      'vin?': 'string',
      'country?': "'us' | 'ca' | 'US' | 'CA'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
