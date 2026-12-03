import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauthHandler = new Hono()
  .post(
    '/oauth/clients/register',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorizations/:authorization_id/consent',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization_id: Schema.String })),
    ),
    sValidator(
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
