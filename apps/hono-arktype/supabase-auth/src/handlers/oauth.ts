import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono()
  .post(
    '/oauth/clients/register',
    sValidator(
      'json',
      type({
        client_name: type('string').describe('Human-readable name of the client application'),
        'client_uri?': type('string.url').describe("URL of the client application's homepage"),
        'logo_uri?': type('string.url').describe("URL of the client application's logo"),
        redirect_uris: type('string.url[]').describe(
          'Array of redirect URIs used by the client (maximum 10)',
        ),
        'client_type?': type("'public' | 'confidential'").describe(
          "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
        ),
        'token_endpoint_auth_method?': type(
          "'none' | 'client_secret_basic' | 'client_secret_post'",
        ).describe(
          "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
        ),
        'grant_types?': type("'authorization_code' | 'refresh_token'")
          .array()
          .describe('OAuth grant types the client will use (defaults to both if not specified)'),
        'response_types?': type("'code'[]").describe('OAuth response types the client will use'),
        'scope?': type('string').describe('Space-separated list of scope values'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    sValidator(
      'form',
      type({
        grant_type: type("'authorization_code' | 'refresh_token'").describe(
          'The grant type being used',
        ),
        'code?': type('string').describe(
          'Authorization code (required for authorization_code grant)',
        ),
        'redirect_uri?': type('string.url').describe(
          'Redirect URI (required for authorization_code grant)',
        ),
        'code_verifier?': type('string').describe(
          'PKCE code verifier (required for authorization_code grant)',
        ),
        'refresh_token?': type('string').describe(
          'Refresh token (required for refresh_token grant)',
        ),
        'client_id?': type('string').describe('OAuth client identifier'),
        'client_secret?': type('string').describe('OAuth client secret (for confidential clients)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      type({
        response_type: "'code'",
        client_id: 'string',
        redirect_uri: 'string.url',
        'scope?': 'string',
        'state?': 'string',
        code_challenge: 'string',
        code_challenge_method: "'S256'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorizations/:authorization_id',
    sValidator('param', type({ authorization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorizations/:authorization_id/consent',
    sValidator('param', type({ authorization_id: 'string' })),
    sValidator(
      'json',
      type({
        action: type("'approve' | 'deny'").describe('Whether to approve or deny the authorization'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
