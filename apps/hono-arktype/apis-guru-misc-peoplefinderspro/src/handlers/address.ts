import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const addressHandler = new Hono().post(
  '/address/autocomplete',
  sValidator(
    'header',
    type({
      'galaxy-ap-name?': 'string',
      'galaxy-ap-password?': 'string',
      'galaxy-search-type?': 'string',
    }),
  ),
  sValidator('json', type({ 'Input?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
