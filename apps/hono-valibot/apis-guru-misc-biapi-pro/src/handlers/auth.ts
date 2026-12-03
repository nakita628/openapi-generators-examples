import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authHandler = new Hono()
  .post(
    '/auth/init',
    sValidator(
      'form',
      v.partial(
        v.object({
          client_id: v.pipe(v.string(), v.description('ID of the client')),
          client_secret: v.pipe(v.string(), v.description('secret of the client')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/jwt',
    sValidator(
      'form',
      v.partial(
        v.object({
          client_id: v.pipe(v.string(), v.description('id of the client')),
          client_secret: v.pipe(v.string(), v.description('secret for the client')),
          expire: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'if set to True, the token will expire n minutes after its creation, n being the value of configuration key auth.default_token_expire (default: True)',
            ),
          ),
          id_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'user for whom the token has to be generated. If not supplied, a user will be created',
            ),
          ),
          scope: v.pipe(v.string(), v.description('scope requested for the token')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/renew',
    sValidator(
      'form',
      v.object({
        client_id: v.pipe(v.string(), v.description('ID of the client')),
        client_secret: v.pipe(v.string(), v.description('secret of the client')),
        grant_type: v.optional(
          v.pipe(v.string(), v.description('default is "client_credentials"')),
        ),
        id_user: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('id of the user to generate a token for'),
        ),
        revoke_previous: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('if true, all other permanent tokens for the user will be deleted'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/token',
    sValidator(
      'form',
      v.object({
        application: v.pipe(v.string(), v.description('application name')),
        grant_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'password when requesting a user token and client_credentials for a payment manage token (default: password)',
            ),
          ),
        ),
        password: v.pipe(v.string(), v.description('password')),
        scope: v.optional(v.pipe(v.string(), v.description('scope requested for the token'))),
        username: v.pipe(v.string(), v.description('username')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/token', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/token/access',
    sValidator(
      'form',
      v.object({
        client_id: v.pipe(v.string(), v.description('ID of the client')),
        client_secret: v.pipe(v.string(), v.description('secret of the client')),
        code: v.pipe(v.string(), v.description("user's temporary code")),
        grant_type: v.optional(
          v.pipe(v.string(), v.description('default is "authorization_code"')),
        ),
        redirect_uri: v.optional(v.pipe(v.string(), v.description('redirect uri used by user'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/token/code', (c) => { throw new Error('Not implemented') })
