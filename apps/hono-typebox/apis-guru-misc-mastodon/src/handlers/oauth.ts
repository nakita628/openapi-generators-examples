import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    tbValidator(
      'query',
      Type.Object({
        response_type: Type.String(),
        client_id: Type.String(),
        redirect_uri: Type.String(),
        scope: Type.Optional(Type.String()),
        force_login: Type.Optional(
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
  .post('/oauth/revoke', (c) => { throw new Error('Not implemented') })
  .post('/oauth/token', (c) => { throw new Error('Not implemented') })
