import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authHandler = new Hono()
  .post(
    '/auth/init',
    sValidator(
      'form',
      type({
        'client_id?': type('string').describe('ID of the client'),
        'client_secret?': type('string').describe('secret of the client'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/jwt',
    sValidator(
      'form',
      type({
        'client_id?': type('string').describe('id of the client'),
        'client_secret?': type('string').describe('secret for the client'),
        'expire?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'if set to True, the token will expire n minutes after its creation, n being the value of configuration key auth.default_token_expire (default: True)',
          ),
        'id_user?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'user for whom the token has to be generated. If not supplied, a user will be created',
          ),
        'scope?': type('string').describe('scope requested for the token'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/renew',
    sValidator(
      'form',
      type({
        client_id: type('string').describe('ID of the client'),
        client_secret: type('string').describe('secret of the client'),
        'grant_type?': type('string').describe('default is "client_credentials"'),
        id_user: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('id of the user to generate a token for'),
        'revoke_previous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('if true, all other permanent tokens for the user will be deleted'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/token',
    sValidator(
      'form',
      type({
        application: type('string').describe('application name'),
        'grant_type?': type('string').describe(
          'password when requesting a user token and client_credentials for a payment manage token (default: password)',
        ),
        password: type('string').describe('password'),
        'scope?': type('string').describe('scope requested for the token'),
        username: type('string').describe('username'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/token', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/token/access',
    sValidator(
      'form',
      type({
        client_id: type('string').describe('ID of the client'),
        client_secret: type('string').describe('secret of the client'),
        code: type('string').describe("user's temporary code"),
        'grant_type?': type('string').describe('default is "authorization_code"'),
        'redirect_uri?': type('string').describe('redirect uri used by user'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/token/code', (c) => { throw new Error('Not implemented') })
