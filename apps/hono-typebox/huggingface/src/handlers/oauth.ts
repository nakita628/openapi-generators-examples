import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono()
  .post(
    '/oauth/register',
    tbValidator(
      'json',
      Type.Object({
        redirect_uris: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
        client_name: Type.Optional(Type.String()),
        client_uri: Type.Optional(Type.String({ format: 'uri' })),
        logo_uri: Type.Optional(Type.String({ format: 'uri' })),
        scope: Type.Optional(Type.String()),
        contacts: Type.Optional(Type.Array(Type.String())),
        token_endpoint_auth_method: Type.Optional(
          Type.Union([
            Type.Literal('client_secret_basic'),
            Type.Literal('none'),
            Type.Literal('client_secret_post'),
          ]),
        ),
        software_id: Type.Optional(Type.String()),
        software_version: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device',
    tbValidator(
      'json',
      Type.Object(
        { client_id: Type.String(), scope: Type.Optional(Type.String()) },
        {
          description:
            'Initiate device authorization as per https://datatracker.ietf.org/doc/html/rfc8628#section-3.1',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/userinfo', (c) => { throw new Error('Not implemented') })
  .post('/oauth/userinfo', (c) => { throw new Error('Not implemented') })
