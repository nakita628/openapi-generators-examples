import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const emailHandler = new Hono().post(
  '/email/enrich',
  sValidator(
    'header',
    type({
      'galaxy-ap-name?': 'string',
      'galaxy-ap-password?': 'string',
      'galaxy-search-type?': 'string',
    }),
  ),
  sValidator('json', type({ 'Email?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
