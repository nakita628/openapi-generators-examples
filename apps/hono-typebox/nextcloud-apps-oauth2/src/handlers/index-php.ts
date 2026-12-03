import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/apps/oauth2/authorize',
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.String(),
        state: Type.String(),
        response_type: Type.String(),
        redirect_uri: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/oauth2/api/v1/token',
    tbValidator(
      'json',
      Type.Object({
        grant_type: Type.Union(
          [Type.Literal('authorization_code'), Type.Literal('refresh_token')],
          { description: 'Token type that should be granted' },
        ),
        code: Type.Optional(
          Type.Union([Type.String({ description: 'Code of the flow' }), Type.Null()]),
        ),
        refresh_token: Type.Optional(
          Type.Union([Type.String({ description: 'Refresh token' }), Type.Null()]),
        ),
        client_id: Type.Optional(
          Type.Union([Type.String({ description: 'Client ID' }), Type.Null()]),
        ),
        client_secret: Type.Optional(
          Type.Union([Type.String({ description: 'Client secret' }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
