import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  tbValidator(
    'header',
    Type.Object({ 'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })) }),
  ),
  tbValidator(
    'form',
    Type.Object({
      client_id: Type.String({
        minLength: 36,
        maxLength: 36,
        description: 'The Client ID of the OAuth client.\n',
      }),
      client_secret: Type.String({
        maxLength: 42,
        description: 'The Client Secret that was displayed when the OAuth client was created.\n',
      }),
      grant_type: Type.Literal('client_credentials', {
        description:
          'The OAuth grant type that will be used to generate the token. The value of this parameter must be `client_credentials`.\n',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
