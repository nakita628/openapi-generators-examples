import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OAuthClientSchemaSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthClientsRegister: t.procedure
    .input(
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
    )
    .output(OAuthClientSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthToken: t.procedure
    .output(
      type({
        'access_token?': type('string').describe('The access token'),
        'token_type?': type('string').describe('Type of token issued'),
        'expires_in?': type('number.integer').describe('Lifetime in seconds of the access token'),
        'refresh_token?': type('string').describe('Refresh token (if applicable)'),
        'scope?': type('string').describe('Authorized scopes'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorize: t.procedure
    .input(
      type({
        response_type: "'code'",
        client_id: 'string',
        redirect_uri: 'string.url',
        'scope?': 'string',
        'state?': 'string',
        code_challenge: 'string',
        code_challenge_method: "'S256'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorizationsAuthorizationId: t.procedure
    .input(type({ authorization_id: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorizationsAuthorizationIdConsent: t.procedure
    .input(
      type({
        authorization_id: 'string',
        action: type("'approve' | 'deny'").describe('Whether to approve or deny the authorization'),
      }),
    )
    .output(type({ 'redirect_url?': 'string.url' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
