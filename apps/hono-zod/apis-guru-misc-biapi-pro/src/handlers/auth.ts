import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authHandler = new Hono()
  .post(
    '/auth/init',
    sValidator(
      'form',
      z.object({
        client_id: z.string().meta({ description: 'ID of the client' }).exactOptional(),
        client_secret: z.string().meta({ description: 'secret of the client' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/jwt',
    sValidator(
      'form',
      z.object({
        client_id: z.string().meta({ description: 'id of the client' }).exactOptional(),
        client_secret: z.string().meta({ description: 'secret for the client' }).exactOptional(),
        expire: z
          .stringbool()
          .meta({
            description:
              'if set to True, the token will expire n minutes after its creation, n being the value of configuration key auth.default_token_expire (default: True)',
          })
          .exactOptional(),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'user for whom the token has to be generated. If not supplied, a user will be created',
          })
          .exactOptional(),
        scope: z.string().meta({ description: 'scope requested for the token' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/renew',
    sValidator(
      'form',
      z.object({
        client_id: z.string().meta({ description: 'ID of the client' }),
        client_secret: z.string().meta({ description: 'secret of the client' }),
        grant_type: z
          .string()
          .meta({ description: 'default is "client_credentials"' })
          .exactOptional(),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'id of the user to generate a token for' }),
        revoke_previous: z
          .stringbool()
          .meta({ description: 'if true, all other permanent tokens for the user will be deleted' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/token',
    sValidator(
      'form',
      z.object({
        application: z.string().meta({ description: 'application name' }),
        grant_type: z
          .string()
          .meta({
            description:
              'password when requesting a user token and client_credentials for a payment manage token (default: password)',
          })
          .exactOptional(),
        password: z.string().meta({ description: 'password' }),
        scope: z.string().meta({ description: 'scope requested for the token' }).exactOptional(),
        username: z.string().meta({ description: 'username' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/token', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/token/access',
    sValidator(
      'form',
      z.object({
        client_id: z.string().meta({ description: 'ID of the client' }),
        client_secret: z.string().meta({ description: 'secret of the client' }),
        code: z.string().meta({ description: "user's temporary code" }),
        grant_type: z
          .string()
          .meta({ description: 'default is "authorization_code"' })
          .exactOptional(),
        redirect_uri: z.string().meta({ description: 'redirect uri used by user' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/token/code', (c) => { throw new Error('Not implemented') })
