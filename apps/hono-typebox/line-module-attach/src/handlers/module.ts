import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const moduleHandler = new Hono().post(
  '/module/auth/v1/token',
  tbValidator(
    'form',
    Type.Object(
      {
        grant_type: Type.String({
          description: 'authorization_code',
          examples: ['authorization_code'],
        }),
        code: Type.String({ description: 'Authorization code received from the LINE Platform.' }),
        redirect_uri: Type.String({
          description:
            'Specify the redirect_uri specified in the URL for authentication and authorization.',
        }),
        code_verifier: Type.Optional(
          Type.String({
            description:
              'Specify when using PKCE (Proof Key for Code Exchange) defined in the OAuth 2.0 extension specification as a countermeasure against authorization code interception attacks.',
          }),
        ),
        client_id: Type.Optional(
          Type.String({
            description:
              'Instead of using Authorization header, you can use this parameter to specify the channel ID of the module channel.\nYou can find the channel ID of the module channel in the LINE Developers Console.\n',
          }),
        ),
        client_secret: Type.Optional(
          Type.String({
            description:
              'Instead of using Authorization header, you can use this parameter to specify the channel secret of the module channel.\nYou can find the channel secret of the module channel in the LINE Developers Console.\n',
          }),
        ),
        region: Type.Optional(
          Type.String({
            description:
              'If you specified a value for region in the URL for authentication and authorization, specify the same value.\n',
          }),
        ),
        basic_search_id: Type.Optional(
          Type.String({
            description:
              'If you specified a value for basic_search_id in the URL for authentication and authorization, specify the same value.',
          }),
        ),
        scope: Type.Optional(
          Type.String({
            description:
              'If you specified a value for scope in the URL for authentication and authorization, specify the same value.',
          }),
        ),
        brand_type: Type.Optional(
          Type.String({
            description:
              'If you specified a value for brand_type in the URL for authentication and authorization, specify the same value.',
          }),
        ),
      },
      { description: 'request of the attachModule' },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
