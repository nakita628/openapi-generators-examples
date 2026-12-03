import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptOAuth2ConsentRequestSessionSchema,
  IntrospectedOAuth2TokenSchema,
  JSONRawMessageSchema,
  JsonPatchDocumentSchema,
  JsonWebKeySchema,
  JsonWebKeySetSchema,
  NullDurationSchema,
  OAuth2ClientSchema,
  OAuth2ConsentRequestSchema,
  OAuth2ConsentSessionsSchema,
  OAuth2LoginRequestSchema,
  OAuth2LogoutRequestSchema,
  OAuth2RedirectToSchema,
  TrustOAuth2JwtGrantIssuerSchema,
  TrustedOAuth2JwtGrantIssuerSchema,
  TrustedOAuth2JwtGrantIssuersSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminClients: t.procedure
    .input(
      type({
        'page_size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'page_token?': 'string',
        'client_name?': 'string',
        'owner?': 'string',
      }),
    )
    .output(type(OAuth2ClientSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminClients: t.procedure
    .input(OAuth2ClientSchema)
    .output(OAuth2ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminClientsId: t.procedure
    .input(type({ id: 'string' }))
    .output(OAuth2ClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminClientsId: t.procedure
    .input(
      type({
        id: 'string',
        'access_token_strategy?': type('string').describe(
          'OAuth 2.0 Access Token Strategy\n\nAccessTokenStrategy is the strategy used to generate access tokens.\nValid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.com/docs/oauth2-oidc/jwt-access-token\nSetting the strategy here overrides the global setting in `strategies.access_token`.',
        ),
        'allowed_cors_origins?': type('string[]').describe(
          "OAuth 2.0 Client Allowed CORS Origins\n\nOne or more URLs (scheme://host[:port]) which are allowed to make CORS requests\nto the /oauth/token endpoint. If this array is empty, the server's CORS origin configuration (`CORS_ALLOWED_ORIGINS`)\nwill be used instead. If this array is set, the allowed origins are appended to the server's CORS origin configuration.\nBe aware that environment variable `CORS_ENABLED` MUST be set to `true` for this to work.",
        ),
        'audience?': type('string[]').describe(
          'OAuth 2.0 Client Audience\n\nAn allow-list defining the audiences this client is allowed to request tokens for. An audience limits\nthe applicability of an OAuth 2.0 Access Token to, for example, certain API endpoints. The value is a list\nof URLs. URLs MUST NOT contain whitespaces.',
        ),
        'authorization_code_grant_access_token_lifespan?': NullDurationSchema,
        'authorization_code_grant_id_token_lifespan?': NullDurationSchema,
        'authorization_code_grant_refresh_token_lifespan?': NullDurationSchema,
        'backchannel_logout_session_required?': type('boolean').describe(
          'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout\nToken to identify the RP session with the OP when the backchannel_logout_uri is used.\nIf omitted, the default value is false.',
        ),
        'backchannel_logout_uri?': type('string').describe(
          'OpenID Connect Back-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
        ),
        'client_credentials_grant_access_token_lifespan?': NullDurationSchema,
        'client_id?': type('string').describe(
          'OAuth 2.0 Client ID\n\nThe ID is immutable. If no ID is provided, a UUID4 will be generated.',
        ),
        'client_name?': type('string').describe(
          'OAuth 2.0 Client Name\n\nThe human-readable name of the client to be presented to the\nend-user during authorization.',
        ),
        'client_secret?': type('string').describe(
          'OAuth 2.0 Client Secret\n\nThe secret will be included in the create request as cleartext, and then\nnever again. The secret is kept in hashed format and is not recoverable once lost.',
        ),
        'client_secret_expires_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'OAuth 2.0 Client Secret Expires At\n\nThe field is currently not supported and its value is always 0.',
          ),
        'client_uri?': type('string').describe(
          'OAuth 2.0 Client URI\n\nClientURI is a URL string of a web page providing information about the client.\nIf present, the server SHOULD display this URL to the end-user in\na clickable fashion.',
        ),
        'contacts?': type('string[]').describe(
          'OAuth 2.0 Client Contact\n\nAn array of strings representing ways to contact people responsible\nfor this client, typically email addresses.',
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "OAuth 2.0 Client Creation Date\n\nCreatedAt returns the timestamp of the client's creation.",
        ),
        'device_authorization_grant_access_token_lifespan?': NullDurationSchema,
        'device_authorization_grant_id_token_lifespan?': NullDurationSchema,
        'device_authorization_grant_refresh_token_lifespan?': NullDurationSchema,
        'frontchannel_logout_session_required?': type('boolean').describe(
          'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be\nincluded to identify the RP session with the OP when the frontchannel_logout_uri is used.\nIf omitted, the default value is false.',
        ),
        'frontchannel_logout_uri?': type('string').describe(
          'OpenID Connect Front-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query\nparameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the\nrequest and to determine which of the potentially multiple sessions is to be logged out; if either is\nincluded, both MUST be.',
        ),
        'grant_types?': type('string[]').describe(
          'OAuth 2.0 Client Grant Types\n\nAn array of OAuth 2.0 grant types the client is allowed to use. Can be one\nof:\n\nClient Credentials Grant: `client_credentials`\nAuthorization Code Grant: `authorization_code`\nOpenID Connect Implicit Grant (deprecated!): `implicit`\nRefresh Token Grant: `refresh_token`\nOAuth 2.0 Token Exchange: `urn:ietf:params:oauth:grant-type:jwt-bearer`\nOAuth 2.0 Device Code Grant: `urn:ietf:params:oauth:grant-type:device_code`',
        ),
        'implicit_grant_access_token_lifespan?': NullDurationSchema,
        'implicit_grant_id_token_lifespan?': NullDurationSchema,
        'jwks?': JsonWebKeySetSchema,
        'jwks_uri?': type('string').describe(
          "OAuth 2.0 Client JSON Web Key Set URL\n\nURL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains\nthe signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the\nClient's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing\nand encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced\nJWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both\nsignatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used\nto provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST\nmatch those in the certificate.",
        ),
        'jwt_bearer_grant_access_token_lifespan?': NullDurationSchema,
        'logo_uri?': type('string').describe(
          "OAuth 2.0 Client Logo URI\n\nA URL string referencing the client's logo.",
        ),
        'metadata?': JSONRawMessageSchema,
        'owner?': type('string').describe(
          'OAuth 2.0 Client Owner\n\nOwner is a string identifying the owner of the OAuth 2.0 Client.',
        ),
        'policy_uri?': type('string').describe(
          'OAuth 2.0 Client Policy URI\n\nPolicyURI is a URL string that points to a human-readable privacy policy document\nthat describes how the deployment organization collects, uses,\nretains, and discloses personal data.',
        ),
        'post_logout_redirect_uris?': type('string[]').describe(
          "Allowed Post-Redirect Logout URIs\n\nArray of URLs supplied by the RP to which it MAY request that the End-User's User Agent be redirected using the\npost_logout_redirect_uri parameter after a logout has been performed.",
        ),
        'redirect_uris?': type('string[]').describe(
          'OAuth 2.0 Client Redirect URIs\n\nRedirectURIs is an array of allowed redirect urls for the client.',
        ),
        'refresh_token_grant_access_token_lifespan?': NullDurationSchema,
        'refresh_token_grant_id_token_lifespan?': NullDurationSchema,
        'refresh_token_grant_refresh_token_lifespan?': NullDurationSchema,
        'registration_access_token?': type('string').describe(
          'OpenID Connect Dynamic Client Registration Access Token\n\nRegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client\nusing Dynamic Client Registration.',
        ),
        'registration_client_uri?': type('string').describe(
          'OpenID Connect Dynamic Client Registration URL\n\nRegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
        ),
        'request_object_signing_alg?': type('string').describe(
          'OpenID Connect Request Object Signing Algorithm\n\nJWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects\nfrom this Client MUST be rejected, if not signed with this algorithm.',
        ),
        'request_uris?': type('string[]').describe(
          'OpenID Connect Request URIs\n\nArray of request_uri values that are pre-registered by the RP for use at the OP. Servers MAY cache the\ncontents of the files referenced by these URIs and not retrieve them at the time they are used in a request.\nOPs can require that request_uri values used be pre-registered with the require_request_uri_registration\ndiscovery parameter.',
        ),
        'response_types?': type('string[]').describe(
          'OAuth 2.0 Client Response Types\n\nAn array of the OAuth 2.0 response type strings that the client can\nuse at the authorization endpoint. Possible values are:\n\n`code` for Authorization Code Grant.\n`token` or `id_token` or `token id_token` for OpenID Connect Implicit Grant (not recommended).\n`code token` or `code id_token` or `code token id_token` for OpenID Connect Hybrid Flow (not recommended).',
        ),
        'scope?': type('string').describe(
          'OAuth 2.0 Client Scope\n\nScope is a string containing a space-separated list of scope values (as\ndescribed in Section 3.3 of OAuth 2.0 [RFC6749]) that the client\ncan use when requesting access tokens.',
        ),
        'sector_identifier_uri?': type('string').describe(
          'OpenID Connect Sector Identifier URI\n\nURL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a\nfile with a single JSON array of redirect_uri values.',
        ),
        'skip_consent?': type('boolean').describe(
          'SkipConsent skips the consent screen for this client. This field can only\nbe set from the admin API.',
        ),
        'skip_logout_consent?': type('boolean').describe(
          'SkipLogoutConsent skips the logout consent screen for this client. This field can only\nbe set from the admin API.',
        ),
        'subject_type?': type('string').describe(
          'OpenID Connect Subject Type\n\nThe `subject_types_supported` Discovery parameter contains a\nlist of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
        ),
        'token_endpoint_auth_method?': type('string').describe(
          'OAuth 2.0 Token Endpoint Authentication Method\n\nRequested Client Authentication method for the Token Endpoint. The options are:\n\n`client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header.\n`client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body.\n`private_key_jwt`: Use JSON Web Tokens to authenticate the client.\n`none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
        ),
        'token_endpoint_auth_signing_alg?': type('string').describe(
          'OAuth 2.0 Token Endpoint Signing Algorithm\n\nRequested Client Authentication signing algorithm for the Token Endpoint.',
        ),
        'tos_uri?': type('string').describe(
          'OAuth 2.0 Client Terms of Service URI\n\nA URL string pointing to a human-readable terms of service\ndocument for the client that describes a contractual relationship\nbetween the end-user and the client that the end-user accepts when\nauthorizing the client.',
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'OAuth 2.0 Client Last Update Date\n\nUpdatedAt returns the timestamp of the last update.',
        ),
        'userinfo_signed_response_alg?': type('string').describe(
          'OpenID Connect Request Userinfo Signed Response Algorithm\n\nJWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT\n[JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims\nas a UTF-8 encoded JSON object using the application/json content-type.',
        ),
      }),
    )
    .output(OAuth2ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminClientsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAdminClientsId: t.procedure
    .input(type({ id: 'string', body: JsonPatchDocumentSchema }))
    .output(OAuth2ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminClientsIdLifespans: t.procedure
    .input(
      type({
        id: 'string',
        'authorization_code_grant_access_token_lifespan?': NullDurationSchema,
        'authorization_code_grant_id_token_lifespan?': NullDurationSchema,
        'authorization_code_grant_refresh_token_lifespan?': NullDurationSchema,
        'client_credentials_grant_access_token_lifespan?': NullDurationSchema,
        'device_authorization_grant_access_token_lifespan?': NullDurationSchema,
        'device_authorization_grant_id_token_lifespan?': NullDurationSchema,
        'device_authorization_grant_refresh_token_lifespan?': NullDurationSchema,
        'implicit_grant_access_token_lifespan?': NullDurationSchema,
        'implicit_grant_id_token_lifespan?': NullDurationSchema,
        'jwt_bearer_grant_access_token_lifespan?': NullDurationSchema,
        'refresh_token_grant_access_token_lifespan?': NullDurationSchema,
        'refresh_token_grant_id_token_lifespan?': NullDurationSchema,
        'refresh_token_grant_refresh_token_lifespan?': NullDurationSchema,
      }),
    )
    .output(OAuth2ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminClientsIdSecretsRotate: t.procedure
    .input(type({ id: 'string' }))
    .output(OAuth2ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminClientsIdSecretsRotate: t.procedure
    .input(type({ id: 'string' }))
    .output(OAuth2ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminKeysSet: t.procedure
    .input(type({ set: 'string' }))
    .output(JsonWebKeySetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminKeysSet: t.procedure
    .input(
      type({
        set: 'string',
        'keys?': type(JsonWebKeySchema)
          .array()
          .describe(
            'List of JSON Web Keys\n\nThe value of the "keys" parameter is an array of JSON Web Key (JWK)\nvalues. By default, the order of the JWK values within the array does\nnot imply an order of preference among them, although applications\nof JWK Sets can choose to assign a meaning to the order for their\npurposes, if desired.',
          ),
      }),
    )
    .output(JsonWebKeySetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminKeysSet: t.procedure
    .input(
      type({
        set: 'string',
        alg: type('string').describe(
          'JSON Web Key Algorithm\n\nThe algorithm to be used for creating the key. Supports `RS256`, `ES256`, `ES512`, `HS512`, and `HS256`.',
        ),
        kid: type('string').describe('JSON Web Key ID\n\nThe Key ID of the key to be created.'),
        use: type('string').describe(
          'JSON Web Key Use\n\nThe "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Valid values are "enc" and "sig".',
        ),
      }),
    )
    .output(JsonWebKeySetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminKeysSet: t.procedure.input(type({ set: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminKeysSetKid: t.procedure
    .input(type({ set: 'string', kid: 'string' }))
    .output(JsonWebKeySetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminKeysSetKid: t.procedure
    .input(
      type({
        set: 'string',
        kid: 'string',
        alg: type('string').describe(
          'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
        ),
        'crv?': 'string',
        'd?': 'string',
        'dp?': 'string',
        'dq?': 'string',
        'e?': 'string',
        'k?': 'string',
        kty: type('string').describe(
          'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
        ),
        'n?': 'string',
        'p?': 'string',
        'q?': 'string',
        'qi?': 'string',
        use: type('string').describe(
          'Use ("public key use") identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
        ),
        'x?': 'string',
        'x5c?': type('string[]').describe(
          'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
        ),
        'y?': 'string',
      }),
    )
    .output(JsonWebKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminKeysSetKid: t.procedure.input(type({ set: 'string', kid: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminOauth2AuthRequestsConsent: t.procedure
    .input(type({ consent_challenge: 'string' }))
    .output(OAuth2ConsentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsConsentAccept: t.procedure
    .input(
      type({
        consent_challenge: 'string',
        'context?': JSONRawMessageSchema,
        'grant_access_token_audience?': type('string[]').describe(
          'GrantedAudience sets the audience the user authorized the client to use. Should be a subset of `requested_access_token_audience`.',
        ),
        'grant_scope?': type('string[]').describe(
          'GrantScope sets the scope the user authorized the client to use. Should be a subset of `requested_scope`.',
        ),
        'remember?': type('boolean').describe(
          'Remember, if set to true, tells ORY Hydra to remember this consent authorization and reuse it if the same\nclient asks the same user for the same, or a subset of, scope.',
        ),
        'remember_for?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'RememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
          ),
        'session?': AcceptOAuth2ConsentRequestSessionSchema,
      }),
    )
    .output(OAuth2RedirectToSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsConsentReject: t.procedure
    .input(
      type({
        consent_challenge: 'string',
        'error?': type('string').describe(
          'The error should follow the OAuth2 error format (e.g. `invalid_request`, `login_required`).\n\nDefaults to `request_denied`.',
        ),
        'error_debug?': type('string').describe(
          'Debug contains information to help resolve the problem as a developer. Usually not exposed\nto the public but only in the server logs.',
        ),
        'error_description?': type('string').describe(
          'Description of the error in a human readable format.',
        ),
        'error_hint?': type('string').describe('Hint to help resolve the error.'),
        'status_code?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Represents the HTTP status code of the error (e.g. 401 or 403)\n\nDefaults to 400',
          ),
      }),
    )
    .output(OAuth2RedirectToSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsDeviceAccept: t.procedure
    .input(type({ device_challenge: 'string', 'user_code?': 'string' }))
    .output(OAuth2RedirectToSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminOauth2AuthRequestsLogin: t.procedure
    .input(type({ login_challenge: 'string' }))
    .output(OAuth2LoginRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsLoginAccept: t.procedure
    .input(
      type({
        login_challenge: 'string',
        'acr?': type('string').describe(
          'ACR sets the Authentication AuthorizationContext Class Reference value for this authentication session. You can use it\nto express that, for example, a user authenticated using two-factor authentication.',
        ),
        'amr?': type('string[]').describe(
          'AMR sets the Authentication Methods References value for this\nauthentication session. You can use it to specify the method a user used to\nauthenticate. For example, if the acr indicates a user used two-factor\nauthentication, the amr can express they used a software-secured key.',
        ),
        'context?': JSONRawMessageSchema,
        'extend_session_lifespan?': type('boolean').describe(
          'Extend OAuth2 authentication session lifespan\n\nIf set to `true`, the OAuth2 authentication cookie lifespan is extended. This is for example useful if you want the user to be able to use `prompt=none` continuously.\n\nThis value can only be set to `true` if the user has an authentication, which is the case if the `skip` value is `true`.',
        ),
        'force_subject_identifier?': type('string').describe(
          'ForceSubjectIdentifier forces the "pairwise" user ID of the end-user that authenticated. The "pairwise" user ID refers to the\n(Pairwise Identifier Algorithm)[http://openid.net/specs/openid-connect-core-1_0.html#PairwiseAlg] of the OpenID\nConnect specification. It allows you to set an obfuscated subject ("user") identifier that is unique to the client.\n\nPlease note that this changes the user ID on endpoint /userinfo and sub claim of the ID Token. It does not change the\nsub claim in the OAuth 2.0 Introspection.\n\nPer default, ORY Hydra handles this value with its own algorithm. In case you want to set this yourself\nyou can use this field. Please note that setting this field has no effect if `pairwise` is not configured in\nORY Hydra or the OAuth 2.0 Client does not expect a pairwise identifier (set via `subject_type` key in the client\'s\nconfiguration).\n\nPlease also be aware that ORY Hydra is unable to properly compute this value during authentication. This implies\nthat you have to compute this value on every authentication process (probably depending on the client ID or some\nother unique value).\n\nIf you fail to compute the proper value, then authentication processes which have id_token_hint set might fail.',
        ),
        'identity_provider_session_id?': type('string').describe(
          'IdentityProviderSessionID is the session ID of the end-user that authenticated.\nIf specified, we will use this value to propagate the logout.',
        ),
        'remember?': type('boolean').describe(
          'Remember, if set to true, tells Ory Hydra to remember this user by telling the user agent (browser) to store\na cookie with authentication data. If the same user performs another OAuth 2.0 Authorization Request, they\nwill not be asked to log in again.',
        ),
        'remember_for?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'RememberFor sets how long the authentication should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered for the duration of the browser session (using a session cookie).',
          ),
        subject: type('string').describe(
          'Subject is the user ID of the end-user that authenticated.',
        ),
      }),
    )
    .output(OAuth2RedirectToSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsLoginReject: t.procedure
    .input(
      type({
        login_challenge: 'string',
        'error?': type('string').describe(
          'The error should follow the OAuth2 error format (e.g. `invalid_request`, `login_required`).\n\nDefaults to `request_denied`.',
        ),
        'error_debug?': type('string').describe(
          'Debug contains information to help resolve the problem as a developer. Usually not exposed\nto the public but only in the server logs.',
        ),
        'error_description?': type('string').describe(
          'Description of the error in a human readable format.',
        ),
        'error_hint?': type('string').describe('Hint to help resolve the error.'),
        'status_code?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Represents the HTTP status code of the error (e.g. 401 or 403)\n\nDefaults to 400',
          ),
      }),
    )
    .output(OAuth2RedirectToSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminOauth2AuthRequestsLogout: t.procedure
    .input(type({ logout_challenge: 'string' }))
    .output(OAuth2LogoutRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsLogoutAccept: t.procedure
    .input(type({ logout_challenge: 'string' }))
    .output(OAuth2RedirectToSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauth2AuthRequestsLogoutReject: t.procedure
    .input(type({ logout_challenge: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminOauth2AuthSessionsConsent: t.procedure
    .input(
      type({
        'page_size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'page_token?': 'string',
        subject: 'string',
        'login_session_id?': 'string',
      }),
    )
    .output(OAuth2ConsentSessionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOauth2AuthSessionsConsent: t.procedure
    .input(
      type({
        'subject?': 'string',
        'client?': 'string',
        'consent_request_id?': 'string',
        'all?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOauth2AuthSessionsLogin: t.procedure
    .input(type({ 'subject?': 'string', 'sid?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminOauth2Introspect: t.procedure.output(IntrospectedOAuth2TokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminOauth2Tokens: t.procedure.input(type({ client_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminTrustGrantsJwtBearerIssuers: t.procedure
    .input(
      type({
        'page_size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'page_token?': 'string',
        'issuer?': 'string',
      }),
    )
    .output(TrustedOAuth2JwtGrantIssuersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTrustGrantsJwtBearerIssuers: t.procedure
    .input(TrustOAuth2JwtGrantIssuerSchema)
    .output(TrustedOAuth2JwtGrantIssuerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminTrustGrantsJwtBearerIssuersId: t.procedure
    .input(type({ id: 'string' }))
    .output(TrustedOAuth2JwtGrantIssuerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminTrustGrantsJwtBearerIssuersId: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
