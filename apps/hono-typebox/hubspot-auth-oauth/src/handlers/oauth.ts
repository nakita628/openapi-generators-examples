import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono()
  .post(
    '/oauth/2026-09/token',
    tbValidator(
      'form',
      Type.Object(
        {
          assertion: Type.Optional(Type.String({ examples: [null] })),
          client_assertion: Type.Optional(Type.String({ examples: [null] })),
          client_assertion_type: Type.Optional(Type.String({ examples: [null] })),
          client_id: Type.Optional(Type.String({ examples: [null] })),
          client_secret: Type.Optional(Type.String({ examples: [null] })),
          code: Type.Optional(Type.String({ examples: [null] })),
          code_verifier: Type.Optional(Type.String({ examples: [null] })),
          grant_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('authorization_code'),
                Type.Literal('client_credentials'),
                Type.Literal('refresh_token'),
                Type.Literal('urn:ietf:params:oauth:grant-type:jwt-bearer'),
              ],
              { examples: [null] },
            ),
          ),
          redirect_uri: Type.Optional(Type.String({ examples: [null] })),
          refresh_token: Type.Optional(Type.String({ examples: [null] })),
          scope: Type.Optional(Type.String({ examples: [null] })),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/2026-09/token/introspect',
    tbValidator(
      'form',
      Type.Object(
        {
          client_id: Type.Optional(Type.String({ examples: [null] })),
          client_secret: Type.Optional(Type.String({ examples: [null] })),
          token: Type.Optional(Type.String({ examples: [null] })),
          token_type_hint: Type.Optional(Type.String({ examples: [null] })),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/2026-09/token/revoke',
    tbValidator(
      'form',
      Type.Object(
        {
          client_id: Type.Optional(Type.String({ examples: [null] })),
          client_secret: Type.Optional(Type.String({ examples: [null] })),
          token: Type.Optional(Type.String({ examples: [null] })),
          token_type_hint: Type.Optional(Type.String({ examples: [null] })),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
