import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OauthGrantTypeSchema, OauthTokenTypeHintSchema } from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/tokens',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'content-type': Type.Optional(Type.String()),
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        grant_type: OauthGrantTypeSchema,
        code: Type.Optional(
          Type.String({
            description:
              'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
            examples: ['auth_...'],
          }),
        ),
        refresh_token: Type.Optional(
          Type.String({
            description:
              'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
            examples: ['refresh_...'],
          }),
        ),
        redirect_uri: Type.Optional(
          Type.String({
            description:
              'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
            examples: ['https://example.com/redirect'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth2/tokens',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'content-type': Type.Optional(Type.String()),
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        token_type_hint: OauthTokenTypeHintSchema,
        token: Type.String({
          description: 'The token you want to revoke.',
          examples: ['access_...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
