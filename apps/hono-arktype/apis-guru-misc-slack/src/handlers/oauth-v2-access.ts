import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthV2AccessHandler = new Hono().get(
  '/oauth.v2.access',
  sValidator(
    'query',
    type({
      'client_id?': 'string',
      'client_secret?': 'string',
      code: 'string',
      'redirect_uri?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
