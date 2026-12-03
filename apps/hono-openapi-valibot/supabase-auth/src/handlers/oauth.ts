import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        client_name: v.pipe(
          v.string(),
          v.description('Human-readable name of the client application'),
        ),
        client_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's homepage"),
          ),
        ),
        logo_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's logo"),
          ),
        ),
        redirect_uris: v.pipe(
          v.array(v.pipe(v.string(), v.url())),
          v.description('Array of redirect URIs used by the client (maximum 10)'),
        ),
        client_type: v.optional(
          v.pipe(
            v.picklist(['public', 'confidential']),
            v.description(
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
            ),
          ),
        ),
        token_endpoint_auth_method: v.optional(
          v.pipe(
            v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
            v.description(
              "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
            ),
          ),
        ),
        grant_types: v.optional(
          v.pipe(
            v.array(v.picklist(['authorization_code', 'refresh_token'])),
            v.description(
              'OAuth grant types the client will use (defaults to both if not specified)',
            ),
          ),
        ),
        response_types: v.optional(
          v.pipe(
            v.array(v.literal('code')),
            v.description('OAuth response types the client will use'),
          ),
        ),
        scope: v.optional(
          v.pipe(v.string(), v.description('Space-separated list of scope values')),
        ),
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
                v.partial(
                  v.object({
                    access_token: v.pipe(v.string(), v.description('The access token')),
                    token_type: v.pipe(
                      v.string(),
                      v.description('Type of token issued'),
                      v.metadata({ examples: ['Bearer'] }),
                    ),
                    expires_in: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Lifetime in seconds of the access token'),
                    ),
                    refresh_token: v.pipe(
                      v.string(),
                      v.description('Refresh token (if applicable)'),
                    ),
                    scope: v.pipe(v.string(), v.description('Authorized scopes')),
                  }),
                ),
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
      v.object({
        grant_type: v.pipe(
          v.picklist(['authorization_code', 'refresh_token']),
          v.description('The grant type being used'),
        ),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description('Authorization code (required for authorization_code grant)'),
          ),
        ),
        redirect_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Redirect URI (required for authorization_code grant)'),
          ),
        ),
        code_verifier: v.optional(
          v.pipe(
            v.string(),
            v.description('PKCE code verifier (required for authorization_code grant)'),
          ),
        ),
        refresh_token: v.optional(
          v.pipe(v.string(), v.description('Refresh token (required for refresh_token grant)')),
        ),
        client_id: v.optional(v.pipe(v.string(), v.description('OAuth client identifier'))),
        client_secret: v.optional(
          v.pipe(v.string(), v.description('OAuth client secret (for confidential clients)')),
        ),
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
      v.object({
        response_type: v.literal('code'),
        client_id: v.string(),
        redirect_uri: v.pipe(v.string(), v.url()),
        scope: v.optional(v.string()),
        state: v.optional(v.string()),
        code_challenge: v.string(),
        code_challenge_method: v.literal('S256'),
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
                v.partial(
                  v.object({
                    authorization_id: v.string(),
                    redirect_uri: v.pipe(v.string(), v.url()),
                    client: v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        name: v.string(),
                        uri: v.pipe(v.string(), v.url()),
                        logo_uri: v.pipe(v.string(), v.url()),
                      }),
                    ),
                    user: v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        email: v.pipe(v.string(), v.email()),
                      }),
                    ),
                    scope: v.string(),
                  }),
                ),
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
    validator('param', v.object({ authorization_id: v.string() })),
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
            'application/json': {
              schema: resolver(v.partial(v.object({ redirect_url: v.pipe(v.string(), v.url()) }))),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
      },
    }),
    validator('param', v.object({ authorization_id: v.string() })),
    validator(
      'json',
      v.object({
        action: v.pipe(
          v.picklist(['approve', 'deny']),
          v.description('Whether to approve or deny the authorization'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
