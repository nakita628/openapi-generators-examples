import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  postOauthClientsRegisterBody: t.Object({
    client_name: t.String({ description: 'Human-readable name of the client application' }),
    client_uri: t.Optional(
      t.String({ format: 'uri', description: "URL of the client application's homepage" }),
    ),
    logo_uri: t.Optional(
      t.String({ format: 'uri', description: "URL of the client application's logo" }),
    ),
    redirect_uris: t.Array(t.String({ format: 'uri' }), {
      description: 'Array of redirect URIs used by the client (maximum 10)',
    }),
    client_type: t.Optional(
      t.UnionEnum(['public', 'confidential'], {
        description:
          "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
        default: undefined,
      }),
    ),
    token_endpoint_auth_method: t.Optional(
      t.UnionEnum(['none', 'client_secret_basic', 'client_secret_post'], {
        description:
          "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
        default: undefined,
      }),
    ),
    grant_types: t.Optional(
      t.Array(t.UnionEnum(['authorization_code', 'refresh_token'], { default: undefined }), {
        description: 'OAuth grant types the client will use (defaults to both if not specified)',
      }),
    ),
    response_types: t.Optional(
      t.Array(t.Literal('code'), { description: 'OAuth response types the client will use' }),
    ),
    scope: t.Optional(t.String({ description: 'Space-separated list of scope values' })),
  }),
  postOauthClientsRegisterResponse429: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 429 })),
    msg: t.Optional(
      t.String({
        example: 'Too many requests. Please try again in a few seconds.',
        description:
          'A basic message describing the rate limit breach. Do not use as an error code identifier.',
      }),
    ),
  }),
  postOauthTokenBody: t.Object({
    grant_type: t.UnionEnum(['authorization_code', 'refresh_token'], {
      description: 'The grant type being used',
      default: undefined,
    }),
    code: t.Optional(
      t.String({ description: 'Authorization code (required for authorization_code grant)' }),
    ),
    redirect_uri: t.Optional(
      t.String({
        format: 'uri',
        description: 'Redirect URI (required for authorization_code grant)',
      }),
    ),
    code_verifier: t.Optional(
      t.String({ description: 'PKCE code verifier (required for authorization_code grant)' }),
    ),
    refresh_token: t.Optional(
      t.String({ description: 'Refresh token (required for refresh_token grant)' }),
    ),
    client_id: t.Optional(t.String({ description: 'OAuth client identifier' })),
    client_secret: t.Optional(
      t.String({ description: 'OAuth client secret (for confidential clients)' }),
    ),
  }),
  postOauthTokenResponse200: t.Object({
    access_token: t.Optional(t.String({ description: 'The access token' })),
    token_type: t.Optional(t.String({ example: 'Bearer', description: 'Type of token issued' })),
    expires_in: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Lifetime in seconds of the access token',
      }),
    ),
    refresh_token: t.Optional(t.String({ description: 'Refresh token (if applicable)' })),
    scope: t.Optional(t.String({ description: 'Authorized scopes' })),
  }),
  getOauthAuthorizeQuery: t.Object({
    response_type: t.Literal('code'),
    client_id: t.String(),
    redirect_uri: t.String({ format: 'uri' }),
    scope: t.Optional(t.String()),
    state: t.Optional(t.String()),
    code_challenge: t.String(),
    code_challenge_method: t.Literal('S256'),
  }),
  getOauthAuthorizationsByAuthorization_idParams: t.Object({ authorization_id: t.String() }),
  getOauthAuthorizationsByAuthorization_idResponse200: t.Object({
    authorization_id: t.Optional(t.String()),
    redirect_uri: t.Optional(t.String({ format: 'uri' })),
    client: t.Optional(
      t.Object({
        id: t.Optional(t.String({ format: 'uuid' })),
        name: t.Optional(t.String()),
        uri: t.Optional(t.String({ format: 'uri' })),
        logo_uri: t.Optional(t.String({ format: 'uri' })),
      }),
    ),
    user: t.Optional(
      t.Object({
        id: t.Optional(t.String({ format: 'uuid' })),
        email: t.Optional(t.String({ format: 'email' })),
      }),
    ),
    scope: t.Optional(t.String()),
  }),
  postOauthAuthorizationsByAuthorization_idConsentParams: t.Object({
    authorization_id: t.String(),
  }),
  postOauthAuthorizationsByAuthorization_idConsentBody: t.Object({
    action: t.UnionEnum(['approve', 'deny'], {
      description: 'Whether to approve or deny the authorization',
      default: undefined,
    }),
  }),
  postOauthAuthorizationsByAuthorization_idConsentResponse200: t.Object({
    redirect_url: t.Optional(t.String({ format: 'uri' })),
  }),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
