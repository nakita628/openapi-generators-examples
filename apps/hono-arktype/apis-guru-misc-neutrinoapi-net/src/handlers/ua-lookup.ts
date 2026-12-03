import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const uaLookupHandler = new Hono().get(
  '/ua-lookup',
  sValidator(
    'query',
    type({
      ua: 'string',
      'ua-version?': 'string',
      'ua-platform?': 'string',
      'ua-platform-version?': 'string',
      'ua-mobile?': 'string',
      'device-model?': 'string',
      'device-brand?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
