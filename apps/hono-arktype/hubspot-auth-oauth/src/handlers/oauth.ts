import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono()
  .post(
    '/oauth/2026-09/token',
    sValidator(
      'form',
      type({
        'assertion?': 'string',
        'client_assertion?': 'string',
        'client_assertion_type?': 'string',
        'client_id?': 'string',
        'client_secret?': 'string',
        'code?': 'string',
        'code_verifier?': 'string',
        'grant_type?':
          "'authorization_code' | 'client_credentials' | 'refresh_token' | 'urn:ietf:params:oauth:grant-type:jwt-bearer'",
        'redirect_uri?': 'string',
        'refresh_token?': 'string',
        'scope?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/2026-09/token/introspect',
    sValidator(
      'form',
      type({
        'client_id?': 'string',
        'client_secret?': 'string',
        'token?': 'string',
        'token_type_hint?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/2026-09/token/revoke',
    sValidator(
      'form',
      type({
        'client_id?': 'string',
        'client_secret?': 'string',
        'token?': 'string',
        'token_type_hint?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
