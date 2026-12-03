import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono()
  .post(
    '/oauth/register',
    sValidator(
      'json',
      type({
        'redirect_uris?': 'string.url[]',
        'client_name?': 'string',
        'client_uri?': 'string.url',
        'logo_uri?': 'string.url',
        'scope?': 'string',
        'contacts?': 'string[]',
        'token_endpoint_auth_method?': "'client_secret_basic' | 'none' | 'client_secret_post'",
        'software_id?': 'string',
        'software_version?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device',
    sValidator(
      'json',
      type({ client_id: 'string', 'scope?': 'string' }).describe(
        'Initiate device authorization as per https://datatracker.ietf.org/doc/html/rfc8628#section-3.1',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/userinfo', (c) => { throw new Error('Not implemented') })
  .post('/oauth/userinfo', (c) => { throw new Error('Not implemented') })
