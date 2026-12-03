import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const authHandler = new Hono()
  .post(
    '/auth/init',
    tbValidator(
      'form',
      Type.Object({
        client_id: Type.Optional(Type.String({ description: 'ID of the client' })),
        client_secret: Type.Optional(Type.String({ description: 'secret of the client' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/jwt',
    tbValidator(
      'form',
      Type.Object({
        client_id: Type.Optional(Type.String({ description: 'id of the client' })),
        client_secret: Type.Optional(Type.String({ description: 'secret for the client' })),
        expire: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        id_user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        scope: Type.Optional(Type.String({ description: 'scope requested for the token' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/renew',
    tbValidator(
      'form',
      Type.Object({
        client_id: Type.String({ description: 'ID of the client' }),
        client_secret: Type.String({ description: 'secret of the client' }),
        grant_type: Type.Optional(Type.String({ description: 'default is "client_credentials"' })),
        id_user: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        revoke_previous: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/token',
    tbValidator(
      'form',
      Type.Object({
        application: Type.String({ description: 'application name' }),
        grant_type: Type.Optional(
          Type.String({
            description:
              'password when requesting a user token and client_credentials for a payment manage token (default: password)',
          }),
        ),
        password: Type.String({ description: 'password' }),
        scope: Type.Optional(Type.String({ description: 'scope requested for the token' })),
        username: Type.String({ description: 'username' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/token', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/token/access',
    tbValidator(
      'form',
      Type.Object({
        client_id: Type.String({ description: 'ID of the client' }),
        client_secret: Type.String({ description: 'secret of the client' }),
        code: Type.String({ description: "user's temporary code" }),
        grant_type: Type.Optional(Type.String({ description: 'default is "authorization_code"' })),
        redirect_uri: Type.Optional(Type.String({ description: 'redirect uri used by user' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/token/code', (c) => { throw new Error('Not implemented') })
