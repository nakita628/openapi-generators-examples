import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono()
  .post(
    '/oauth/clients/register',
    tbValidator(
      'json',
      Type.Object({
        client_name: Type.String({ description: 'Human-readable name of the client application' }),
        client_uri: Type.Optional(
          Type.String({ format: 'uri', description: "URL of the client application's homepage" }),
        ),
        logo_uri: Type.Optional(
          Type.String({ format: 'uri', description: "URL of the client application's logo" }),
        ),
        redirect_uris: Type.Array(Type.String({ format: 'uri' }), {
          description: 'Array of redirect URIs used by the client (maximum 10)',
        }),
        client_type: Type.Optional(
          Type.Union([Type.Literal('public'), Type.Literal('confidential')], {
            description:
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
          }),
        ),
        token_endpoint_auth_method: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('client_secret_basic'),
              Type.Literal('client_secret_post'),
            ],
            {
              description:
                "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
            },
          ),
        ),
        grant_types: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('authorization_code'), Type.Literal('refresh_token')]),
            {
              description:
                'OAuth grant types the client will use (defaults to both if not specified)',
            },
          ),
        ),
        response_types: Type.Optional(
          Type.Array(Type.Literal('code'), {
            description: 'OAuth response types the client will use',
          }),
        ),
        scope: Type.Optional(Type.String({ description: 'Space-separated list of scope values' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    tbValidator(
      'form',
      Type.Object({
        grant_type: Type.Union(
          [Type.Literal('authorization_code'), Type.Literal('refresh_token')],
          { description: 'The grant type being used' },
        ),
        code: Type.Optional(
          Type.String({
            description: 'Authorization code (required for authorization_code grant)',
          }),
        ),
        redirect_uri: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'Redirect URI (required for authorization_code grant)',
          }),
        ),
        code_verifier: Type.Optional(
          Type.String({
            description: 'PKCE code verifier (required for authorization_code grant)',
          }),
        ),
        refresh_token: Type.Optional(
          Type.String({ description: 'Refresh token (required for refresh_token grant)' }),
        ),
        client_id: Type.Optional(Type.String({ description: 'OAuth client identifier' })),
        client_secret: Type.Optional(
          Type.String({ description: 'OAuth client secret (for confidential clients)' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorize',
    tbValidator(
      'query',
      Type.Object({
        response_type: Type.Literal('code'),
        client_id: Type.String(),
        redirect_uri: Type.String({ format: 'uri' }),
        scope: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
        code_challenge: Type.String(),
        code_challenge_method: Type.Literal('S256'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorizations/:authorization_id',
    tbValidator('param', Type.Object({ authorization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorizations/:authorization_id/consent',
    tbValidator('param', Type.Object({ authorization_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Union([Type.Literal('approve'), Type.Literal('deny')], {
          description: 'Whether to approve or deny the authorization',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
