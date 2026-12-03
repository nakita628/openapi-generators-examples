import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchemaSchema,
  OAuthClientSchemaSchema,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
  UnauthorizedResponseResponse,
} from '../components'

export const oauthHandler = new Hono()
  .post(
    '/oauth/clients/register',
    describeRoute({
      summary: 'Register a new OAuth client dynamically (public endpoint).',
      description:
        'Allows applications to register as OAuth clients with this server dynamically. This follows the OAuth 2.0 Dynamic Client Registration Protocol. Only available when OAuth server is enabled and dynamic registration is allowed (set `GOTRUE_OAUTH_SERVER_ENABLED=true` and `GOTRUE_OAUTH_SERVER_ALLOW_DYNAMIC_REGISTRATION=true` for self-hosted or enable both settings in Supabase Dashboard).\n',
      tags: ['oauth-server'],
      responses: {
        '201': {
          description: 'OAuth client registered successfully',
          content: { 'application/json': { schema: resolver(OAuthClientSchemaSchema) } },
        },
        '400': BadRequestResponseResponse,
        '429': RateLimitResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'OAuth 2.1 Token endpoint',
      description:
        'Issues access tokens in exchange for authorization codes or refresh tokens. Supports authorization_code and refresh_token grant types. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      tags: ['oauth-server'],
      responses: {
        '200': {
          description: 'Access token issued successfully',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'access_token?': type('string').describe('The access token'),
                  'token_type?': type('string').describe('Type of token issued'),
                  'expires_in?': type('number.integer').describe(
                    'Lifetime in seconds of the access token',
                  ),
                  'refresh_token?': type('string').describe('Refresh token (if applicable)'),
                  'scope?': type('string').describe('Authorized scopes'),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'OAuth 2.1 Authorization endpoint',
      description:
        'Initiates the OAuth authorization code flow. Redirects users to login and authorize the requesting application. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      tags: ['oauth-server'],
      responses: {
        '302': {
          description: 'Redirect to login or authorization page',
          headers: { Location: { schema: { type: 'string', format: 'uri' } } },
        },
        '400': BadRequestResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get OAuth authorization details',
      description:
        'Retrieves details about a pending OAuth authorization request. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      tags: ['oauth-server'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description: 'Authorization details',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'authorization_id?': 'string',
                  'redirect_uri?': 'string.url',
                  'client?': type({
                    'id?': 'string.uuid',
                    'name?': 'string',
                    'uri?': 'string.url',
                    'logo_uri?': 'string.url',
                  }),
                  'user?': type({ 'id?': 'string.uuid', 'email?': 'string.email' }),
                  'scope?': 'string',
                }),
              ),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '404': {
          description: 'Authorization not found',
          content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
        },
      },
    }),
    validator('param', type({ authorization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorizations/:authorization_id/consent',
    describeRoute({
      summary: 'Approve or deny OAuth authorization',
      description:
        'User approves or denies authorization to the OAuth client. Only available when OAuth server is enabled (set `GOTRUE_OAUTH_SERVER_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
      tags: ['oauth-server'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description: 'Authorization consent processed',
          content: {
            'application/json': { schema: resolver(type({ 'redirect_url?': 'string.url' })) },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
      },
    }),
    validator('param', type({ authorization_id: 'string' })),
    validator(
      'json',
      type({
        action: type("'approve' | 'deny'").describe('Whether to approve or deny the authorization'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
