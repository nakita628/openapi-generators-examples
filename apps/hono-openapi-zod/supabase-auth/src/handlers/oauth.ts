import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        client_name: z
          .string()
          .meta({ description: 'Human-readable name of the client application' }),
        client_uri: z
          .url()
          .meta({ description: "URL of the client application's homepage" })
          .exactOptional(),
        logo_uri: z
          .url()
          .meta({ description: "URL of the client application's logo" })
          .exactOptional(),
        redirect_uris: z
          .array(z.url())
          .meta({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
        client_type: z
          .enum(['public', 'confidential'])
          .meta({
            description:
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
          })
          .exactOptional(),
        token_endpoint_auth_method: z
          .enum(['none', 'client_secret_basic', 'client_secret_post'])
          .meta({
            description:
              "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
          })
          .exactOptional(),
        grant_types: z
          .array(z.enum(['authorization_code', 'refresh_token']))
          .meta({
            description:
              'OAuth grant types the client will use (defaults to both if not specified)',
          })
          .exactOptional(),
        response_types: z
          .array(z.literal('code'))
          .meta({ description: 'OAuth response types the client will use' })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Space-separated list of scope values' })
          .exactOptional(),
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
                z.object({
                  access_token: z
                    .string()
                    .meta({ description: 'The access token' })
                    .exactOptional(),
                  token_type: z
                    .string()
                    .meta({ description: 'Type of token issued', examples: ['Bearer'] })
                    .exactOptional(),
                  expires_in: z
                    .int()
                    .meta({ description: 'Lifetime in seconds of the access token' })
                    .exactOptional(),
                  refresh_token: z
                    .string()
                    .meta({ description: 'Refresh token (if applicable)' })
                    .exactOptional(),
                  scope: z.string().meta({ description: 'Authorized scopes' }).exactOptional(),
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
      z.object({
        grant_type: z
          .enum(['authorization_code', 'refresh_token'])
          .meta({ description: 'The grant type being used' }),
        code: z
          .string()
          .meta({ description: 'Authorization code (required for authorization_code grant)' })
          .exactOptional(),
        redirect_uri: z
          .url()
          .meta({ description: 'Redirect URI (required for authorization_code grant)' })
          .exactOptional(),
        code_verifier: z
          .string()
          .meta({ description: 'PKCE code verifier (required for authorization_code grant)' })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({ description: 'Refresh token (required for refresh_token grant)' })
          .exactOptional(),
        client_id: z.string().meta({ description: 'OAuth client identifier' }).exactOptional(),
        client_secret: z
          .string()
          .meta({ description: 'OAuth client secret (for confidential clients)' })
          .exactOptional(),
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
      z.object({
        response_type: z.literal('code'),
        client_id: z.string(),
        redirect_uri: z.url(),
        scope: z.string().exactOptional(),
        state: z.string().exactOptional(),
        code_challenge: z.string(),
        code_challenge_method: z.literal('S256'),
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
                z.object({
                  authorization_id: z.string().exactOptional(),
                  redirect_uri: z.url().exactOptional(),
                  client: z
                    .object({
                      id: z.uuid().exactOptional(),
                      name: z.string().exactOptional(),
                      uri: z.url().exactOptional(),
                      logo_uri: z.url().exactOptional(),
                    })
                    .exactOptional(),
                  user: z
                    .object({ id: z.uuid().exactOptional(), email: z.email().exactOptional() })
                    .exactOptional(),
                  scope: z.string().exactOptional(),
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
    validator('param', z.object({ authorization_id: z.string() })),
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
              schema: resolver(z.object({ redirect_url: z.url().exactOptional() })),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
      },
    }),
    validator('param', z.object({ authorization_id: z.string() })),
    validator(
      'json',
      z.object({
        action: z
          .enum(['approve', 'deny'])
          .meta({ description: 'Whether to approve or deny the authorization' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
