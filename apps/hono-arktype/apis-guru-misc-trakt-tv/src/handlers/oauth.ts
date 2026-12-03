import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      type({
        response_type: 'string',
        client_id: 'string',
        redirect_uri: 'string',
        'state?': 'string',
      }),
    ),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/device/code', sValidator('json', type({ 'client_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth/device/token',
    sValidator(
      'json',
      type({ 'client_id?': 'string', 'client_secret?': 'string', 'code?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/revoke',
    sValidator(
      'json',
      type({ 'client_id?': 'string', 'client_secret?': 'string', 'token?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    sValidator(
      'json',
      type({
        'client_id?': 'string',
        'client_secret?': 'string',
        'grant_type?': 'string',
        'redirect_uri?': 'string',
        'refresh_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
