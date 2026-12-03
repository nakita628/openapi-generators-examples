import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/apps/oauth2/authorize',
    sValidator(
      'query',
      type({
        client_id: 'string',
        state: 'string',
        response_type: 'string',
        'redirect_uri?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/oauth2/api/v1/token',
    sValidator(
      'json',
      type({
        grant_type: type("'authorization_code' | 'refresh_token'").describe(
          'Token type that should be granted',
        ),
        'code?': type('string | null').describe('Code of the flow'),
        'refresh_token?': type('string | null').describe('Refresh token'),
        'client_id?': type('string | null').describe('Client ID'),
        'client_secret?': type('string | null').describe('Client secret'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
