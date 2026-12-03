import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthClientSchemaSchema)),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '429': RateLimitResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_name: Schema.String.annotate({
            description: 'Human-readable name of the client application',
          }),
          client_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "URL of the client application's homepage",
            }),
          ),
          logo_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "URL of the client application's logo",
            }),
          ),
          redirect_uris: Schema.Array(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
          client_type: Schema.optionalKey(
            Schema.Literals(['public', 'confidential']).annotate({
              description:
                "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
            }),
          ),
          token_endpoint_auth_method: Schema.optionalKey(
            Schema.Literals(['none', 'client_secret_basic', 'client_secret_post']).annotate({
              description:
                "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
            }),
          ),
          grant_types: Schema.optionalKey(
            Schema.Array(Schema.Literals(['authorization_code', 'refresh_token'])).annotate({
              description:
                'OAuth grant types the client will use (defaults to both if not specified)',
            }),
          ),
          response_types: Schema.optionalKey(
            Schema.Array(Schema.Literal('code')).annotate({
              description: 'OAuth response types the client will use',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({ description: 'Space-separated list of scope values' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    access_token: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The access token' }),
                    ),
                    token_type: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Type of token issued',
                        jsonSchemaExamples: ['Bearer'],
                      }),
                    ),
                    expires_in: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Lifetime in seconds of the access token',
                      }),
                    ),
                    refresh_token: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Refresh token (if applicable)' }),
                    ),
                    scope: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Authorized scopes' }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.Literals(['authorization_code', 'refresh_token']).annotate({
            description: 'The grant type being used',
          }),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Authorization code (required for authorization_code grant)',
            }),
          ),
          redirect_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Redirect URI (required for authorization_code grant)',
            }),
          ),
          code_verifier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'PKCE code verifier (required for authorization_code grant)',
            }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Refresh token (required for refresh_token grant)',
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'OAuth client identifier' }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description: 'OAuth client secret (for confidential clients)',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response_type: Schema.Literal('code'),
          client_id: Schema.String,
          redirect_uri: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          scope: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          code_challenge: Schema.String,
          code_challenge_method: Schema.Literal('S256'),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    authorization_id: Schema.optionalKey(Schema.String),
                    redirect_uri: Schema.optionalKey(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
                    client: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                        name: Schema.optionalKey(Schema.String),
                        uri: Schema.optionalKey(
                          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                        ),
                        logo_uri: Schema.optionalKey(
                          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                        ),
                      }),
                    ),
                    user: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                        email: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ),
                        ),
                      }),
                    ),
                    scope: Schema.optionalKey(Schema.String),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization_id: Schema.String })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    redirect_url: Schema.optionalKey(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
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
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['approve', 'deny']).annotate({
            description: 'Whether to approve or deny the authorization',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
