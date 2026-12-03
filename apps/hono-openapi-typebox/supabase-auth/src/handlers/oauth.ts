import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchemaSchema,
  OAuthClientSchemaSchema,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
  UnauthorizedResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuthClientSchemaSchema)) },
          },
        },
        '400': BadRequestResponseResponse,
        '429': RateLimitResponseResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          client_name: Type.String({
            description: 'Human-readable name of the client application',
          }),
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
          scope: Type.Optional(
            Type.String({ description: 'Space-separated list of scope values' }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    access_token: Type.Optional(Type.String({ description: 'The access token' })),
                    token_type: Type.Optional(
                      Type.String({ description: 'Type of token issued', examples: ['Bearer'] }),
                    ),
                    expires_in: Type.Optional(
                      Type.Integer({ description: 'Lifetime in seconds of the access token' }),
                    ),
                    refresh_token: Type.Optional(
                      Type.String({ description: 'Refresh token (if applicable)' }),
                    ),
                    scope: Type.Optional(Type.String({ description: 'Authorized scopes' })),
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
      toStandardSchemaV1(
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
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    authorization_id: Type.Optional(Type.String()),
                    redirect_uri: Type.Optional(Type.String({ format: 'uri' })),
                    client: Type.Optional(
                      Type.Object({
                        id: Type.Optional(Type.String({ format: 'uuid' })),
                        name: Type.Optional(Type.String()),
                        uri: Type.Optional(Type.String({ format: 'uri' })),
                        logo_uri: Type.Optional(Type.String({ format: 'uri' })),
                      }),
                    ),
                    user: Type.Optional(
                      Type.Object({
                        id: Type.Optional(Type.String({ format: 'uuid' })),
                        email: Type.Optional(Type.String({ format: 'email' })),
                      }),
                    ),
                    scope: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponseResponse,
        '404': {
          description: 'Authorization not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ authorization_id: Type.String() }))),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ redirect_url: Type.Optional(Type.String({ format: 'uri' })) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ authorization_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Union([Type.Literal('approve'), Type.Literal('deny')], {
            description: 'Whether to approve or deny the authorization',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
