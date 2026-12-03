import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const VerifiableCredentialProofSchema = type({ 'jwt?': 'string', 'proof_type?': 'string' })

export type VerifiableCredentialProof = typeof VerifiableCredentialProofSchema.infer

export const CreateVerifiableCredentialRequestBodySchema = type({
  'format?': 'string',
  'proof?': VerifiableCredentialProofSchema,
  'types?': 'string[]',
})

export type CreateVerifiableCredentialRequestBody =
  typeof CreateVerifiableCredentialRequestBodySchema.infer

export const DefaultErrorSchema = type('unknown').describe(
  'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
)

export type DefaultError = typeof DefaultErrorSchema.infer

export const NullDurationSchema = type('string')
  .and(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)
  .describe('Specify a time duration in milliseconds, seconds, minutes, hours.')

export type NullDuration = typeof NullDurationSchema.infer

export const JsonWebKeySchema = type({
  alg: type('string').describe(
    'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
  ),
  'crv?': 'string',
  'd?': 'string',
  'dp?': 'string',
  'dq?': 'string',
  'e?': 'string',
  'k?': 'string',
  kid: type('string').describe(
    'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
  ),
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
})

export type JsonWebKey = typeof JsonWebKeySchema.infer

export const JsonWebKeySetSchema = type({
  'keys?': type(JsonWebKeySchema)
    .array()
    .describe(
      'List of JSON Web Keys\n\nThe value of the "keys" parameter is an array of JSON Web Key (JWK)\nvalues. By default, the order of the JWK values within the array does\nnot imply an order of preference among them, although applications\nof JWK Sets can choose to assign a meaning to the order for their\npurposes, if desired.',
    ),
}).describe('JSON Web Key Set')

export type JsonWebKeySet = typeof JsonWebKeySetSchema.infer

export const JSONRawMessageSchema = type('unknown')

export type JSONRawMessage = typeof JSONRawMessageSchema.infer

export const OAuth2ClientSchema = type({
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
}).describe(
  'OAuth 2.0 Clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
)

export type OAuth2Client = typeof OAuth2ClientSchema.infer

export const NullTime2Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type NullTime2 = typeof NullTime2Schema.infer

export const DeviceUserAuthRequestSchema = type({
  challenge: type('string').describe(
    'ID is the identifier ("device challenge") of the device grant request. It is used to\nidentify the session.',
  ),
  'client?': OAuth2ClientSchema,
  'handled_at?': NullTime2Schema,
  'request_url?': type('string').describe(
    'RequestURL is the original Device Authorization URL requested.',
  ),
  'requested_access_token_audience?': type('string[]').describe(
    'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
  ),
  'requested_scope?': type('string[]').describe(
    'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
  ),
})

export type DeviceUserAuthRequest = typeof DeviceUserAuthRequestSchema.infer

export const NullBoolSchema = type('boolean | null')

export type NullBool = typeof NullBoolSchema.infer

export const NullIntSchema = type('number.integer | null')

export type NullInt = typeof NullIntSchema.infer

export const NullStringSchema = type('string | null')

export type NullString = typeof NullStringSchema.infer

export const NullTimeSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).or('null')

export type NullTime = typeof NullTimeSchema.infer

export const NullUUIDSchema = type('string | null')

export type NullUUID = typeof NullUUIDSchema.infer

export const RFC6749ErrorJsonSchema = type({
  'error?': 'string',
  'error_debug?': 'string',
  'error_description?': 'string',
  'error_hint?': 'string',
  'status_code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type RFC6749ErrorJson = typeof RFC6749ErrorJsonSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Time = typeof TimeSchema.infer

export const UUIDSchema = type('string')

export type UUID = typeof UUIDSchema.infer

export const AcceptDeviceUserCodeRequestSchema = type({ 'user_code?': 'string' }).describe(
  'Contains information on an device verification',
)

export type AcceptDeviceUserCodeRequest = typeof AcceptDeviceUserCodeRequestSchema.infer

export const AcceptOAuth2ConsentRequestSessionSchema = type({
  'access_token?': type('unknown').describe(
    'AccessToken sets session data for the access and refresh token, as well as any future tokens issued by the\nrefresh grant. Keep in mind that this data will be available to anyone performing OAuth 2.0 Challenge Introspection.\nIf only your services can perform OAuth 2.0 Challenge Introspection, this is usually fine. But if third parties\ncan access that endpoint as well, sensitive data from the session might be exposed to them. Use with care!',
  ),
  'id_token?': type('unknown').describe(
    "IDToken sets session data for the OpenID Connect ID token. Keep in mind that the session'id payloads are readable\nby anyone that has access to the ID Challenge. Use with care!",
  ),
})

export type AcceptOAuth2ConsentRequestSession = typeof AcceptOAuth2ConsentRequestSessionSchema.infer

export const AcceptOAuth2ConsentRequestSchema = type({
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'RememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
    ),
  'session?': AcceptOAuth2ConsentRequestSessionSchema,
})

export type AcceptOAuth2ConsentRequest = typeof AcceptOAuth2ConsentRequestSchema.infer

export const AcceptOAuth2LoginRequestSchema = type({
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'RememberFor sets how long the authentication should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered for the duration of the browser session (using a session cookie).',
    ),
  subject: type('string').describe('Subject is the user ID of the end-user that authenticated.'),
})

export type AcceptOAuth2LoginRequest = typeof AcceptOAuth2LoginRequestSchema.infer

export const CreateJsonWebKeySetSchema = type({
  alg: type('string').describe(
    'JSON Web Key Algorithm\n\nThe algorithm to be used for creating the key. Supports `RS256`, `ES256`, `ES512`, `HS512`, and `HS256`.',
  ),
  kid: type('string').describe('JSON Web Key ID\n\nThe Key ID of the key to be created.'),
  use: type('string').describe(
    'JSON Web Key Use\n\nThe "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Valid values are "enc" and "sig".',
  ),
}).describe('Create JSON Web Key Set Request Body')

export type CreateJsonWebKeySet = typeof CreateJsonWebKeySetSchema.infer

export const CredentialSupportedDraft00Schema = type({
  'cryptographic_binding_methods_supported?': type('string[]').describe(
    'OpenID Connect Verifiable Credentials Cryptographic Binding Methods Supported\n\nContains a list of cryptographic binding methods supported for signing the proof.',
  ),
  'cryptographic_suites_supported?': type('string[]').describe(
    'OpenID Connect Verifiable Credentials Cryptographic Suites Supported\n\nContains a list of cryptographic suites methods supported for signing the proof.',
  ),
  'format?': type('string').describe(
    'OpenID Connect Verifiable Credentials Format\n\nContains the format that is supported by this authorization server.',
  ),
  'types?': type('string[]').describe(
    'OpenID Connect Verifiable Credentials Types\n\nContains the types of verifiable credentials supported.',
  ),
}).describe('Includes information about the supported verifiable credentials.')

export type CredentialSupportedDraft00 = typeof CredentialSupportedDraft00Schema.infer

export const DeviceAuthorizationSchema = type({
  'device_code?': type('string').describe('The device verification code.'),
  'expires_in?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The lifetime in seconds of the "device_code" and "user_code".'),
  'interval?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The minimum amount of time in seconds that the client\nSHOULD wait between polling requests to the token endpoint.  If no\nvalue is provided, clients MUST use 5 as the default.',
    ),
  'user_code?': type('string').describe('The end-user verification code.'),
  'verification_uri?': type('string').describe(
    'The end-user verification URI on the authorization\nserver.  The URI should be short and easy to remember as end users\nwill be asked to manually type it into their user agent.',
  ),
  'verification_uri_complete?': type('string').describe(
    'A verification URI that includes the "user_code" (or\nother information with the same function as the "user_code"),\nwhich is designed for non-textual transmission.',
  ),
}).describe("# Ory's OAuth 2.0 Device Authorization API")

export type DeviceAuthorization = typeof DeviceAuthorizationSchema.infer

export const ErrorOAuth2Schema = type({
  'error?': type('string').describe('Error'),
  'error_debug?': type('string').describe('Error Debug Information\n\nOnly available in dev mode.'),
  'error_description?': type('string').describe('Error Description'),
  'error_hint?': type('string').describe('Error Hint\n\nHelps the user identify the error cause.'),
  'status_code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('HTTP Status Code'),
}).describe('Error')

export type ErrorOAuth2 = typeof ErrorOAuth2Schema.infer

export const GenericErrorSchema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The status code'),
  'debug?': type('string').describe(
    'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
  ),
  'details?': type('unknown').describe('Further error details'),
  'id?': type('string').describe(
    'The error ID\n\nUseful when trying to identify various errors in application logic.',
  ),
  message: type('string').describe("Error message\n\nThe error's message."),
  'reason?': type('string').describe('A human-readable reason for the error'),
  'request?': type('string').describe(
    'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
  ),
  'status?': type('string').describe('The status description'),
})

export type GenericError = typeof GenericErrorSchema.infer

export const HealthNotReadyStatusSchema = type({
  'errors?': type({ '[string]': 'string' }).describe(
    'Errors contains a list of errors that caused the not ready status.',
  ),
})

export type HealthNotReadyStatus = typeof HealthNotReadyStatusSchema.infer

export const HealthStatusSchema = type({
  'status?': type('string').describe('Status always contains "ok".'),
})

export type HealthStatus = typeof HealthStatusSchema.infer

export const IntrospectedOAuth2TokenSchema = type({
  active: type('boolean').describe(
    'Active is a boolean indicator of whether or not the presented token\nis currently active.  The specifics of a token\'s "active" state\nwill vary depending on the implementation of the authorization\nserver and the information it keeps about its tokens, but a "true"\nvalue return for the "active" property will generally indicate\nthat a given token has been issued by this authorization server,\nhas not been revoked by the resource owner, and is within its\ngiven time window of validity (e.g., after its issuance time and\nbefore its expiration time).',
  ),
  'aud?': type('string[]').describe("Audience contains a list of the token's intended audiences."),
  'client_id?': type('string').describe(
    'ID is a client identifier for the OAuth 2.0 client that\nrequested this token.',
  ),
  'exp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Expires at is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token will expire.',
    ),
  'ext?': type({ '[string]': 'unknown' }).describe('Extra is arbitrary data set by the session.'),
  'iat?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Issued at is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token was\noriginally issued.',
    ),
  'iss?': type('string').describe('IssuerURL is a string representing the issuer of this token'),
  'nbf?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'NotBefore is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token is not to be\nused before.',
    ),
  'obfuscated_subject?': type('string').describe(
    'ObfuscatedSubject is set when the subject identifier algorithm was set to "pairwise" during authorization.\nIt is the `sub` value of the ID Token that was issued.',
  ),
  'scope?': type('string').describe(
    'Scope is a JSON string containing a space-separated list of\nscopes associated with this token.',
  ),
  'sub?': type('string').describe(
    'Subject of the token, as defined in JWT [RFC7519].\nUsually a machine-readable identifier of the resource owner who\nauthorized this token.',
  ),
  'token_type?': type('string').describe(
    "TokenType is the introspected token's type, typically `Bearer`.",
  ),
  'token_use?': type('string').describe(
    "TokenUse is the introspected token's use, for example `access_token` or `refresh_token`.",
  ),
  'username?': type('string').describe(
    'Username is a human-readable identifier for the resource owner who\nauthorized this token.',
  ),
}).describe(
  "Introspection contains an access token's session data as specified by\n[IETF RFC 7662](https://tools.ietf.org/html/rfc7662)",
)

export type IntrospectedOAuth2Token = typeof IntrospectedOAuth2TokenSchema.infer

export const JsonPatchSchema = type({
  'from?': type('string').describe(
    'This field is used together with operation "move" and uses JSON Pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
  ),
  op: type('string').describe(
    'The operation to be performed. One of "add", "remove", "replace", "move", "copy", or "test".',
  ),
  path: type('string').describe(
    'The path to the target path. Uses JSON pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
  ),
  'value?': type('unknown').describe(
    'The value to be used within the operations.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
  ),
}).describe('A JSONPatch document as defined by RFC 6902')

export type JsonPatch = typeof JsonPatchSchema.infer

export const JsonPatchDocumentSchema = type(JsonPatchSchema)
  .array()
  .describe('A JSONPatchDocument request')

export type JsonPatchDocument = typeof JsonPatchDocumentSchema.infer

export const KeysetPaginationRequestParametersSchema = type({
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
    .describe(
      'Items per Page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    ),
  'page_token?': type('string').describe(
    'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  ),
}).describe(
  'For details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
)

export type KeysetPaginationRequestParameters = typeof KeysetPaginationRequestParametersSchema.infer

export const KeysetPaginationResponseHeadersSchema = type({
  'link?': type('string').describe(
    'The Link HTTP Header\n\nThe `Link` header contains a comma-delimited list of links to the following pages:\n\nfirst: The first page of results.\nnext: The next page of results.\n\nPages are omitted if they do not exist. For example, if there is no next page, the `next` link is omitted. Examples:\n\n</admin/sessions?page_size=250&page_token={last_item_uuid}; rel="first",/admin/sessions?page_size=250&page_token=>; rel="next"',
  ),
}).describe(
  'The `Link` HTTP header contains multiple links (`first`, `next`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/sessions?page_size=250&page_token=>; rel="first"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
)

export type KeysetPaginationResponseHeaders = typeof KeysetPaginationResponseHeadersSchema.infer

export const NullInt64Schema = type('number.integer | null')

export type NullInt64 = typeof NullInt64Schema.infer

export const OAuth2ClientTokenLifespansSchema = type({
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
}).describe('Lifespans of different token types issued for this OAuth 2.0 Client.')

export type OAuth2ClientTokenLifespans = typeof OAuth2ClientTokenLifespansSchema.infer

export const OAuth2ConsentRequestOpenIDConnectContextSchema = type({
  'acr_values?': type('string[]').describe(
    'ACRValues is the Authentication AuthorizationContext Class Reference requested in the OAuth 2.0 Authorization request.\nIt is a parameter defined by OpenID Connect and expresses which level of authentication (e.g. 2FA) is required.\n\nOpenID Connect defines it as follows:\n> Requested Authentication AuthorizationContext Class Reference values. Space-separated string that specifies the acr values\nthat the Authorization Server is being requested to use for processing this Authentication Request, with the\nvalues appearing in order of preference. The Authentication AuthorizationContext Class satisfied by the authentication\nperformed is returned as the acr Claim Value, as specified in Section 2. The acr Claim is requested as a\nVoluntary Claim by this parameter.',
  ),
  'display?': type('string').describe(
    'Display is a string value that specifies how the Authorization Server displays the authentication and consent user interface pages to the End-User.\nThe defined values are:\npage: The Authorization Server SHOULD display the authentication and consent UI consistent with a full User Agent page view. If the display parameter is not specified, this is the default display mode.\npopup: The Authorization Server SHOULD display the authentication and consent UI consistent with a popup User Agent window. The popup User Agent window should be of an appropriate size for a login-focused dialog and should not obscure the entire window that it is popping up over.\ntouch: The Authorization Server SHOULD display the authentication and consent UI consistent with a device that leverages a touch interface.\nwap: The Authorization Server SHOULD display the authentication and consent UI consistent with a "feature phone" type display.\n\nThe Authorization Server MAY also attempt to detect the capabilities of the User Agent and present an appropriate display.',
  ),
  'id_token_hint_claims?': type({ '[string]': 'unknown' }).describe(
    "IDTokenHintClaims are the claims of the ID Token previously issued by the Authorization Server being passed as a hint about the\nEnd-User's current or past authenticated session with the Client.",
  ),
  'login_hint?': type('string').describe(
    'LoginHint hints about the login identifier the End-User might use to log in (if necessary).\nThis hint can be used by an RP if it first asks the End-User for their e-mail address (or other identifier)\nand then wants to pass that value as a hint to the discovered authorization service. This value MAY also be a\nphone number in the format specified for the phone_number Claim. The use of this parameter is optional.',
  ),
  'ui_locales?': type('string[]').describe(
    'UILocales is the End-User\'id preferred languages and scripts for the user interface, represented as a\nspace-separated list of BCP47 [RFC5646] language tag values, ordered by preference. For instance, the value\n"fr-CA fr en" represents a preference for French as spoken in Canada, then French (without a region designation),\nfollowed by English (without a region designation). An error SHOULD NOT result if some or all of the requested\nlocales are not supported by the OpenID Provider.',
  ),
})

export type OAuth2ConsentRequestOpenIDConnectContext =
  typeof OAuth2ConsentRequestOpenIDConnectContextSchema.infer

export const OAuth2ConsentRequestSchema = type({
  'acr?': type('string').describe(
    'ACR represents the Authentication AuthorizationContext Class Reference value for this authentication session. You can use it\nto express that, for example, a user authenticated using two factor authentication.',
  ),
  'amr?': type('string[]').describe(
    'AMR is the Authentication Methods References value for this\nauthentication session. You can use it to specify the method a user used to\nauthenticate. For example, if the acr indicates a user used two factor\nauthentication, the amr can express they used a software-secured key.',
  ),
  challenge: type('string').describe(
    'Challenge is used to retrieve/accept/deny the consent request.',
  ),
  'client?': OAuth2ClientSchema,
  'consent_request_id?': type('string').describe(
    'ConsentRequestID is the ID of the consent request.',
  ),
  'context?': JSONRawMessageSchema,
  'login_challenge?': type('string').describe(
    'LoginChallenge is the login challenge this consent challenge belongs to. It can be used to associate\na login and consent request in the login & consent app.',
  ),
  'login_session_id?': type('string').describe(
    'LoginSessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag)\nthis ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false)\nthis will be a new random value. This value is used as the "sid" parameter in the ID Token and in OIDC Front-/Back-\nchannel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
  ),
  'oidc_context?': OAuth2ConsentRequestOpenIDConnectContextSchema,
  'request_url?': type('string').describe(
    'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which\ninitiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but\nmight come in handy if you want to deal with additional request parameters.',
  ),
  'requested_access_token_audience?': type('string[]').describe(
    'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
  ),
  'requested_scope?': type('string[]').describe(
    'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
  ),
  'skip?': type('boolean').describe(
    'Skip, if true, implies that the client has requested the same scopes from the same user previously.\nIf true, you must not ask the user to grant the requested scopes. You must however either allow or deny the\nconsent request using the usual API call.',
  ),
  'subject?': type('string').describe(
    'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope\nrequested by the OAuth 2.0 client.',
  ),
})

export type OAuth2ConsentRequest = typeof OAuth2ConsentRequestSchema.infer

export const OAuth2ConsentSessionSchema = type({
  'consent_request?': OAuth2ConsentRequestSchema,
  'consent_request_id?': type('string').describe(
    'ConsentRequestID is the identifier of the consent request that initiated this consent session.',
  ),
  'context?': JSONRawMessageSchema,
  'grant_access_token_audience?': type('string[]').describe(
    'Audience Granted\n\nGrantedAudience sets the audience the user authorized the client to use. Should be a subset of `requested_access_token_audience`.',
  ),
  'grant_scope?': type('string[]').describe(
    'Scope Granted\n\nGrantScope sets the scope the user authorized the client to use. Should be a subset of `requested_scope`.',
  ),
  'handled_at?': NullTime2Schema,
  'remember?': type('boolean').describe(
    'Remember Consent\n\nRemember, if set to true, tells ORY Hydra to remember this consent authorization and reuse it if the same\nclient asks the same user for the same, or a subset of, scope.',
  ),
  'remember_for?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Remember Consent For\n\nRememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
    ),
  'session?': AcceptOAuth2ConsentRequestSessionSchema,
}).describe('A completed OAuth 2.0 Consent Session.')

export type OAuth2ConsentSession = typeof OAuth2ConsentSessionSchema.infer

export const OAuth2ConsentSessionsSchema = type(OAuth2ConsentSessionSchema)
  .array()
  .describe('List of OAuth 2.0 Consent Sessions')

export type OAuth2ConsentSessions = typeof OAuth2ConsentSessionsSchema.infer

export const OAuth2LoginRequestSchema = type({
  challenge: type('string').describe('ID is the identifier of the login request.'),
  client: OAuth2ClientSchema,
  'oidc_context?': OAuth2ConsentRequestOpenIDConnectContextSchema,
  request_url: type('string').describe(
    'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which\ninitiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but\nmight come in handy if you want to deal with additional request parameters.',
  ),
  'requested_access_token_audience?': type('string[]').describe(
    'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
  ),
  'requested_scope?': type('string[]').describe(
    'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
  ),
  'session_id?': type('string').describe(
    'SessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag)\nthis ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false)\nthis will be a new random value. This value is used as the "sid" parameter in the ID Token and in OIDC Front-/Back-\nchannel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
  ),
  skip: type('boolean').describe(
    'Skip, if true, implies that the client has requested the same scopes from the same user previously.\nIf true, you can skip asking the user to grant the requested scopes, and simply forward the user to the redirect URL.\n\nThis feature allows you to update / set session information.',
  ),
  subject: type('string').describe(
    'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope\nrequested by the OAuth 2.0 client. If this value is set and `skip` is true, you MUST include this subject type\nwhen accepting the login request, or the request will fail.',
  ),
})

export type OAuth2LoginRequest = typeof OAuth2LoginRequestSchema.infer

export const OAuth2LogoutRequestSchema = type({
  'challenge?': type('string').describe(
    'Challenge is used to retrieve/accept/deny the logout request.',
  ),
  'client?': OAuth2ClientSchema,
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'request_url?': type('string').describe('RequestURL is the original Logout URL requested.'),
  'requested_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'rp_initiated?': type('boolean').describe(
    'RPInitiated is set to true if the request was initiated by a Relying Party (RP), also known as an OAuth 2.0 Client.',
  ),
  'sid?': type('string').describe(
    'SessionID is the login session ID that was requested to log out.',
  ),
  'subject?': type('string').describe('Subject is the user for whom the logout was requested.'),
})

export type OAuth2LogoutRequest = typeof OAuth2LogoutRequestSchema.infer

export const OAuth2RedirectToSchema = type({
  redirect_to: type('string').describe(
    "RedirectURL is the URL which you should redirect the user's browser to once the authentication process is completed.",
  ),
}).describe('Contains a redirect URL used to complete a login, consent, or logout request.')

export type OAuth2RedirectTo = typeof OAuth2RedirectToSchema.infer

export const OAuth2TokenExchangeSchema = type({
  'access_token?': type('string').describe('The access token issued by the authorization server.'),
  'expires_in?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The lifetime in seconds of the access token. For\nexample, the value "3600" denotes that the access token will\nexpire in one hour from the time the response was generated.',
    ),
  'id_token?': type('string').describe('To retrieve a refresh token request the id_token scope.'),
  'refresh_token?': type('string').describe(
    'The refresh token, which can be used to obtain new\naccess tokens. To retrieve it add the scope "offline" to your access token request.',
  ),
  'scope?': type('string').describe('The scope of the access token'),
  'token_type?': type('string').describe('The type of the token issued'),
}).describe('OAuth2 Token Exchange Result')

export type OAuth2TokenExchange = typeof OAuth2TokenExchangeSchema.infer

export const OidcConfigurationSchema = type({
  authorization_endpoint: type('string').describe('OAuth 2.0 Authorization Endpoint URL'),
  'backchannel_logout_session_supported?': type('boolean').describe(
    'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the OP can pass a sid (session ID) Claim in the Logout Token to identify the RP\nsession with the OP. If supported, the sid Claim is also included in ID Tokens issued by the OP',
  ),
  'backchannel_logout_supported?': type('boolean').describe(
    'OpenID Connect Back-Channel Logout Supported\n\nBoolean value specifying whether the OP supports back-channel logout, with true indicating support.',
  ),
  'claims_parameter_supported?': type('boolean').describe(
    'OpenID Connect Claims Parameter Parameter Supported\n\nBoolean value specifying whether the OP supports use of the claims parameter, with true indicating support.',
  ),
  'claims_supported?': type('string[]').describe(
    'OpenID Connect Supported Claims\n\nJSON array containing a list of the Claim Names of the Claims that the OpenID Provider MAY be able to supply\nvalues for. Note that for privacy or other reasons, this might not be an exhaustive list.',
  ),
  'code_challenge_methods_supported?': type('string[]').describe(
    'OAuth 2.0 PKCE Supported Code Challenge Methods\n\nJSON array containing a list of Proof Key for Code Exchange (PKCE) [RFC7636] code challenge methods supported\nby this authorization server.',
  ),
  'credentials_endpoint_draft_00?': type('string').describe(
    'OpenID Connect Verifiable Credentials Endpoint\n\nContains the URL of the Verifiable Credentials Endpoint.',
  ),
  'credentials_supported_draft_00?': type(CredentialSupportedDraft00Schema)
    .array()
    .describe(
      'OpenID Connect Verifiable Credentials Supported\n\nJSON array containing a list of the Verifiable Credentials supported by this authorization server.',
    ),
  device_authorization_endpoint: type('string').describe(
    'OAuth 2.0 Device Authorization Endpoint URL',
  ),
  'end_session_endpoint?': type('string').describe(
    'OpenID Connect End-Session Endpoint\n\nURL at the OP to which an RP can perform a redirect to request that the End-User be logged out at the OP.',
  ),
  'frontchannel_logout_session_supported?': type('boolean').describe(
    'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the OP can pass iss (issuer) and sid (session ID) query parameters to identify\nthe RP session with the OP when the frontchannel_logout_uri is used. If supported, the sid Claim is also\nincluded in ID Tokens issued by the OP.',
  ),
  'frontchannel_logout_supported?': type('boolean').describe(
    'OpenID Connect Front-Channel Logout Supported\n\nBoolean value specifying whether the OP supports HTTP-based logout, with true indicating support.',
  ),
  'grant_types_supported?': type('string[]').describe(
    'OAuth 2.0 Supported Grant Types\n\nJSON array containing a list of the OAuth 2.0 Grant Type values that this OP supports.',
  ),
  id_token_signed_response_alg: type('string[]').describe(
    'OpenID Connect Default ID Token Signing Algorithms\n\nAlgorithm used to sign OpenID Connect ID Tokens.',
  ),
  id_token_signing_alg_values_supported: type('string[]').describe(
    'OpenID Connect Supported ID Token Signing Algorithms\n\nJSON array containing a list of the JWS signing algorithms (alg values) supported by the OP for the ID Token\nto encode the Claims in a JWT.',
  ),
  issuer: type('string').describe(
    'OpenID Connect Issuer URL\n\nAn URL using the https scheme with no query or fragment component that the OP asserts as its IssuerURL Identifier.\nIf IssuerURL discovery is supported , this value MUST be identical to the issuer value returned\nby WebFinger. This also MUST be identical to the iss Claim value in ID Tokens issued from this IssuerURL.',
  ),
  jwks_uri: type('string').describe(
    "OpenID Connect Well-Known JSON Web Keys URL\n\nURL of the OP's JSON Web Key Set [JWK] document. This contains the signing key(s) the RP uses to validate\nsignatures from the OP. The JWK Set MAY also contain the Server's encryption key(s), which are used by RPs\nto encrypt requests to the Server. When both signing and encryption keys are made available, a use (Key Use)\nparameter value is REQUIRED for all keys in the referenced JWK Set to indicate each key's intended usage.\nAlthough some algorithms allow the same key to be used for both signatures and encryption, doing so is\nNOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used to provide X.509 representations of\nkeys provided. When used, the bare key values MUST still be present and MUST match those in the certificate.",
  ),
  'registration_endpoint?': type('string').describe(
    'OpenID Connect Dynamic Client Registration Endpoint URL',
  ),
  'request_object_signing_alg_values_supported?': type('string[]').describe(
    'OpenID Connect Supported Request Object Signing Algorithms\n\nJSON array containing a list of the JWS signing algorithms (alg values) supported by the OP for Request Objects,\nwhich are described in Section 6.1 of OpenID Connect Core 1.0 [OpenID.Core]. These algorithms are used both when\nthe Request Object is passed by value (using the request parameter) and when it is passed by reference\n(using the request_uri parameter).',
  ),
  'request_parameter_supported?': type('boolean').describe(
    'OpenID Connect Request Parameter Supported\n\nBoolean value specifying whether the OP supports use of the request parameter, with true indicating support.',
  ),
  'request_uri_parameter_supported?': type('boolean').describe(
    'OpenID Connect Request URI Parameter Supported\n\nBoolean value specifying whether the OP supports use of the request_uri parameter, with true indicating support.',
  ),
  'require_request_uri_registration?': type('boolean').describe(
    'OpenID Connect Requires Request URI Registration\n\nBoolean value specifying whether the OP requires any request_uri values used to be pre-registered\nusing the request_uris registration parameter.',
  ),
  'response_modes_supported?': type('string[]').describe(
    'OAuth 2.0 Supported Response Modes\n\nJSON array containing a list of the OAuth 2.0 response_mode values that this OP supports.',
  ),
  response_types_supported: type('string[]').describe(
    'OAuth 2.0 Supported Response Types\n\nJSON array containing a list of the OAuth 2.0 response_type values that this OP supports. Dynamic OpenID\nProviders MUST support the code, id_token, and the token id_token Response Type values.',
  ),
  'revocation_endpoint?': type('string').describe(
    "OAuth 2.0 Token Revocation URL\n\nURL of the authorization server's OAuth 2.0 revocation endpoint.",
  ),
  'scopes_supported?': type('string[]').describe(
    'OAuth 2.0 Supported Scope Values\n\nJSON array containing a list of the OAuth 2.0 [RFC6749] scope values that this server supports. The server MUST\nsupport the openid scope value. Servers MAY choose not to advertise some supported scope values even when this parameter is used',
  ),
  subject_types_supported: type('string[]').describe(
    'OpenID Connect Supported Subject Types\n\nJSON array containing a list of the Subject Identifier types that this OP supports. Valid types include\npairwise and public.',
  ),
  token_endpoint: type('string').describe('OAuth 2.0 Token Endpoint URL'),
  'token_endpoint_auth_methods_supported?': type('string[]').describe(
    'OAuth 2.0 Supported Client Authentication Methods\n\nJSON array containing a list of Client Authentication methods supported by this Token Endpoint. The options are\nclient_secret_post, client_secret_basic, client_secret_jwt, and private_key_jwt, as described in Section 9 of OpenID Connect Core 1.0',
  ),
  'userinfo_endpoint?': type('string').describe(
    "OpenID Connect Userinfo URL\n\nURL of the OP's UserInfo Endpoint.",
  ),
  userinfo_signed_response_alg: type('string[]').describe(
    'OpenID Connect User Userinfo Signing Algorithm\n\nAlgorithm used to sign OpenID Connect Userinfo Responses.',
  ),
  'userinfo_signing_alg_values_supported?': type('string[]').describe(
    'OpenID Connect Supported Userinfo Signing Algorithm\n\nJSON array containing a list of the JWS [JWS] signing algorithms (alg values) [JWA] supported by the UserInfo Endpoint to encode the Claims in a JWT [JWT].',
  ),
}).describe(
  'Includes links to several endpoints (for example `/oauth2/token`) and exposes information on supported signature algorithms\namong others.',
)

export type OidcConfiguration = typeof OidcConfigurationSchema.infer

export const OidcUserInfoSchema = type({
  'birthdate?': type('string').describe(
    "End-User's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format. The year MAY be 0000, indicating that it is omitted. To represent only the year, YYYY format is allowed. Note that depending on the underlying platform's date related function, providing just year can result in varying month and day, so the implementers need to take this factor into account to correctly process the dates.",
  ),
  'email?': type('string').describe(
    "End-User's preferred e-mail address. Its value MUST conform to the RFC 5322 [RFC5322] addr-spec syntax. The RP MUST NOT rely upon this value being unique, as discussed in Section 5.7.",
  ),
  'email_verified?': type('boolean').describe(
    "True if the End-User's e-mail address has been verified; otherwise false. When this Claim Value is true, this means that the OP took affirmative steps to ensure that this e-mail address was controlled by the End-User at the time the verification was performed. The means by which an e-mail address is verified is context-specific, and dependent upon the trust framework or contractual agreements within which the parties are operating.",
  ),
  'family_name?': type('string').describe(
    'Surname(s) or last name(s) of the End-User. Note that in some cultures, people can have multiple family names or no family name; all can be present, with the names being separated by space characters.',
  ),
  'gender?': type('string').describe(
    "End-User's gender. Values defined by this specification are female and male. Other values MAY be used when neither of the defined values are applicable.",
  ),
  'given_name?': type('string').describe(
    'Given name(s) or first name(s) of the End-User. Note that in some cultures, people can have multiple given names; all can be present, with the names being separated by space characters.',
  ),
  'locale?': type('string').describe(
    "End-User's locale, represented as a BCP47 [RFC5646] language tag. This is typically an ISO 639-1 Alpha-2 [ISO639‑1] language code in lowercase and an ISO 3166-1 Alpha-2 [ISO3166‑1] country code in uppercase, separated by a dash. For example, en-US or fr-CA. As a compatibility note, some implementations have used an underscore as the separator rather than a dash, for example, en_US; Relying Parties MAY choose to accept this locale syntax as well.",
  ),
  'middle_name?': type('string').describe(
    'Middle name(s) of the End-User. Note that in some cultures, people can have multiple middle names; all can be present, with the names being separated by space characters. Also note that in some cultures, middle names are not used.',
  ),
  'name?': type('string').describe(
    "End-User's full name in displayable form including all name parts, possibly including titles and suffixes, ordered according to the End-User's locale and preferences.",
  ),
  'nickname?': type('string').describe(
    'Casual name of the End-User that may or may not be the same as the given_name. For instance, a nickname value of Mike might be returned alongside a given_name value of Michael.',
  ),
  'phone_number?': type('string').describe(
    "End-User's preferred telephone number. E.164 [E.164] is RECOMMENDED as the format of this Claim, for example, +1 (425) 555-1212 or +56 (2) 687 2400. If the phone number contains an extension, it is RECOMMENDED that the extension be represented using the RFC 3966 [RFC3966] extension syntax, for example, +1 (604) 555-1234;ext=5678.",
  ),
  'phone_number_verified?': type('boolean').describe(
    "True if the End-User's phone number has been verified; otherwise false. When this Claim Value is true, this means that the OP took affirmative steps to ensure that this phone number was controlled by the End-User at the time the verification was performed. The means by which a phone number is verified is context-specific, and dependent upon the trust framework or contractual agreements within which the parties are operating. When true, the phone_number Claim MUST be in E.164 format and any extensions MUST be represented in RFC 3966 format.",
  ),
  'picture?': type('string').describe(
    "URL of the End-User's profile picture. This URL MUST refer to an image file (for example, a PNG, JPEG, or GIF image file), rather than to a Web page containing an image. Note that this URL SHOULD specifically reference a profile photo of the End-User suitable for displaying when describing the End-User, rather than an arbitrary photo taken by the End-User.",
  ),
  'preferred_username?': type('string').describe(
    'Non-unique shorthand name by which the End-User wishes to be referred to at the RP, such as janedoe or j.doe. This value MAY be any valid JSON string including special characters such as @, /, or whitespace.',
  ),
  'profile?': type('string').describe(
    "URL of the End-User's profile page. The contents of this Web page SHOULD be about the End-User.",
  ),
  'sub?': type('string').describe('Subject - Identifier for the End-User at the IssuerURL.'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Time the End-User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
    ),
  'website?': type('string').describe(
    "URL of the End-User's Web page or blog. This Web page SHOULD contain information published by the End-User or an organization that the End-User is affiliated with.",
  ),
  'zoneinfo?': type('string').describe(
    "String from zoneinfo [zoneinfo] time zone database representing the End-User's time zone. For example, Europe/Paris or America/Los_Angeles.",
  ),
}).describe('OpenID Connect Userinfo')

export type OidcUserInfo = typeof OidcUserInfoSchema.infer

export const RejectOAuth2RequestSchema = type({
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Represents the HTTP status code of the error (e.g. 401 or 403)\n\nDefaults to 400'),
})

export type RejectOAuth2Request = typeof RejectOAuth2RequestSchema.infer

export const TokenPaginationSchema = type({
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
    .describe(
      'Items per page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    ),
  'page_token?': type('string').describe(
    'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  ),
})

export type TokenPagination = typeof TokenPaginationSchema.infer

export const TokenPaginationHeadersSchema = type({
  'link?': type('string').describe(
    'The link header contains pagination links.\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).\n\nin: header',
  ),
  'x-total-count?': type('string').describe('The total number of clients.\n\nin: header'),
})

export type TokenPaginationHeaders = typeof TokenPaginationHeadersSchema.infer

export const TokenPaginationRequestParametersSchema = type({
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500'))
    .describe(
      'Items per Page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    ),
  'page_token?': type('string').describe(
    'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  ),
}).describe(
  'The `Link` HTTP header contains multiple links (`first`, `next`, `last`, `previous`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/clients?page_size={limit}&page_token={offset}>; rel="{page}"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
)

export type TokenPaginationRequestParameters = typeof TokenPaginationRequestParametersSchema.infer

export const TokenPaginationResponseHeadersSchema = type({
  'link?': type('string').describe(
    'The Link HTTP Header\n\nThe `Link` header contains a comma-delimited list of links to the following pages:\n\nfirst: The first page of results.\nnext: The next page of results.\nprev: The previous page of results.\nlast: The last page of results.\n\nPages are omitted if they do not exist. For example, if there is no next page, the `next` link is omitted. Examples:\n\n</clients?page_size=5&page_token=0>; rel="first",</clients?page_size=5&page_token=15>; rel="next",</clients?page_size=5&page_token=5>; rel="prev",</clients?page_size=5&page_token=20>; rel="last"',
  ),
  'x-total-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The X-Total-Count HTTP Header\n\nThe `X-Total-Count` header contains the total number of items in the collection.',
    ),
}).describe(
  'The `Link` HTTP header contains multiple links (`first`, `next`, `last`, `previous`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/clients?page_size={limit}&page_token={offset}>; rel="{page}"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
)

export type TokenPaginationResponseHeaders = typeof TokenPaginationResponseHeadersSchema.infer

export const TrustOAuth2JwtGrantIssuerSchema = type({
  'allow_any_subject?': type('boolean').describe(
    'The "allow_any_subject" indicates that the issuer is allowed to have any principal as the subject of the JWT.',
  ),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The "expires_at" indicates, when grant will expire, so we will reject assertion from "issuer" targeting "subject".',
  ),
  issuer: type('string').describe(
    'The "issuer" identifies the principal that issued the JWT assertion (same as "iss" claim in JWT).',
  ),
  jwk: JsonWebKeySchema,
  scope: type('string[]').describe(
    'The "scope" contains list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749])',
  ),
  'subject?': type('string').describe(
    'The "subject" identifies the principal that is the subject of the JWT.',
  ),
}).describe('Trust OAuth2 JWT Bearer Grant Type Issuer Request Body')

export type TrustOAuth2JwtGrantIssuer = typeof TrustOAuth2JwtGrantIssuerSchema.infer

export const TrustedOAuth2JwtGrantJsonWebKeySchema = type({
  'kid?': type('string').describe(
    'The "key_id" is key unique identifier (same as kid header in jws/jwt).',
  ),
  'set?': type('string').describe(
    'The "set" is basically a name for a group(set) of keys. Will be the same as "issuer" in grant.',
  ),
}).describe('OAuth2 JWT Bearer Grant Type Issuer Trusted JSON Web Key')

export type TrustedOAuth2JwtGrantJsonWebKey = typeof TrustedOAuth2JwtGrantJsonWebKeySchema.infer

export const TrustedOAuth2JwtGrantIssuerSchema = type({
  'allow_any_subject?': type('boolean').describe(
    'The "allow_any_subject" indicates that the issuer is allowed to have any principal as the subject of the JWT.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The "created_at" indicates, when grant was created.'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The "expires_at" indicates, when grant will expire, so we will reject assertion from "issuer" targeting "subject".',
  ),
  'id?': 'string',
  'issuer?': type('string').describe(
    'The "issuer" identifies the principal that issued the JWT assertion (same as "iss" claim in JWT).',
  ),
  'public_key?': TrustedOAuth2JwtGrantJsonWebKeySchema,
  'scope?': type('string[]').describe(
    'The "scope" contains list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749])',
  ),
  'subject?': type('string').describe(
    'The "subject" identifies the principal that is the subject of the JWT.',
  ),
}).describe('OAuth2 JWT Bearer Grant Type Issuer Trust Relationship')

export type TrustedOAuth2JwtGrantIssuer = typeof TrustedOAuth2JwtGrantIssuerSchema.infer

export const TrustedOAuth2JwtGrantIssuersSchema = type(TrustedOAuth2JwtGrantIssuerSchema)
  .array()
  .describe('OAuth2 JWT Bearer Grant Type Issuer Trust Relationships')

export type TrustedOAuth2JwtGrantIssuers = typeof TrustedOAuth2JwtGrantIssuersSchema.infer

export const UnexpectedErrorSchema = type('string')

export type UnexpectedError = typeof UnexpectedErrorSchema.infer

export const VerifiableCredentialPrimingResponseSchema = type({
  'c_nonce?': 'string',
  'c_nonce_expires_in?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'error?': 'string',
  'error_debug?': 'string',
  'error_description?': 'string',
  'error_hint?': 'string',
  'format?': 'string',
  'status_code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type VerifiableCredentialPrimingResponse =
  typeof VerifiableCredentialPrimingResponseSchema.infer

export const VerifiableCredentialResponseSchema = type({
  'credential_draft_00?': 'string',
  'format?': 'string',
})

export type VerifiableCredentialResponse = typeof VerifiableCredentialResponseSchema.infer

export const VerifyUserCodeRequestSchema = type({
  'client?': OAuth2ClientSchema,
  'device_code_request_id?': 'string',
  'request_url?': type('string').describe(
    'RequestURL is the original Device Authorization URL requested.',
  ),
  'requested_access_token_audience?': type('string[]').describe(
    'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
  ),
  'requested_scope?': type('string[]').describe(
    'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
  ),
})

export type VerifyUserCodeRequest = typeof VerifyUserCodeRequestSchema.infer

export const VersionSchema = type({
  'version?': type('string').describe("Version is the service's version."),
})

export type Version = typeof VersionSchema.infer

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerSecurityScheme = { scheme: 'bearer', type: 'http' }
export const Oauth2SecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://hydra.demo.ory.sh/oauth2/auth',
      scopes: {
        offline: 'A scope required when requesting refresh tokens (alias for `offline_access`)',
        offline_access: 'A scope required when requesting refresh tokens',
        openid: 'Request an OpenID Connect ID Token',
      },
      tokenUrl: 'https://hydra.demo.ory.sh/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const EmptyResponseResponse = {
  description:
    'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is\ntypically 204.',
}
export const ErrorOAuth2BadRequestResponse = {
  content: { 'application/json': { schema: ErrorOAuth2Schema } },
  description: 'Bad Request Error Response',
}
export const ErrorOAuth2DefaultResponse = {
  content: { 'application/json': { schema: ErrorOAuth2Schema } },
  description: 'Default Error Response',
}
export const ErrorOAuth2NotFoundResponse = {
  content: { 'application/json': { schema: ErrorOAuth2Schema } },
  description: 'Not Found Error Response',
}
export const ListOAuth2ClientsResponse = {
  content: { 'application/json': { schema: type(OAuth2ClientSchema).array() } },
  description: 'Paginated OAuth2 Client List Response',
}

export const getWellKnownJwksJsonHandler = defineHandler({
  response: { '~standard': JsonWebKeySetSchema['~standard'] },
})

export const getWellKnownOpenidConfigurationHandler = defineHandler({
  response: { '~standard': OidcConfigurationSchema['~standard'] },
})

export const getAdminClientsHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
    })['~standard'],
  },
  response: { '~standard': type(OAuth2ClientSchema).array()['~standard'] },
})

export const postAdminClientsHandler = defineHandler({
  json: { '~standard': OAuth2ClientSchema['~standard'] },
  response: { '~standard': OAuth2ClientSchema['~standard'] },
})

export const getAdminClientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': OAuth2ClientSchema['~standard'] },
})

export const putAdminClientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': OAuth2ClientSchema['~standard'] },
  response: { '~standard': OAuth2ClientSchema['~standard'] },
})

export const deleteAdminClientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchAdminClientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': JsonPatchDocumentSchema['~standard'] },
  response: { '~standard': OAuth2ClientSchema['~standard'] },
})

export const putAdminClientsIdLifespansHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': OAuth2ClientTokenLifespansSchema['~standard'] },
  response: { '~standard': OAuth2ClientSchema['~standard'] },
})

export const postAdminClientsIdSecretsRotateHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': OAuth2ClientSchema['~standard'] },
})

export const deleteAdminClientsIdSecretsRotateHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': OAuth2ClientSchema['~standard'] },
})

export const getAdminKeysSetHandler = defineHandler({
  param: { '~standard': type({ set: 'string' })['~standard'] },
  response: { '~standard': JsonWebKeySetSchema['~standard'] },
})

export const putAdminKeysSetHandler = defineHandler({
  param: { '~standard': type({ set: 'string' })['~standard'] },
  json: { '~standard': JsonWebKeySetSchema['~standard'] },
  response: { '~standard': JsonWebKeySetSchema['~standard'] },
})

export const postAdminKeysSetHandler = defineHandler({
  param: { '~standard': type({ set: 'string' })['~standard'] },
  json: { '~standard': CreateJsonWebKeySetSchema['~standard'] },
  response: { '~standard': JsonWebKeySetSchema['~standard'] },
})

export const deleteAdminKeysSetHandler = defineHandler({
  param: { '~standard': type({ set: 'string' })['~standard'] },
})

export const getAdminKeysSetKidHandler = defineHandler({
  param: { '~standard': type({ set: 'string', kid: 'string' })['~standard'] },
  response: { '~standard': JsonWebKeySetSchema['~standard'] },
})

export const putAdminKeysSetKidHandler = defineHandler({
  param: { '~standard': type({ set: 'string', kid: 'string' })['~standard'] },
  json: { '~standard': JsonWebKeySchema['~standard'] },
  response: { '~standard': JsonWebKeySchema['~standard'] },
})

export const deleteAdminKeysSetKidHandler = defineHandler({
  param: { '~standard': type({ set: 'string', kid: 'string' })['~standard'] },
})

export const getAdminOauth2AuthRequestsConsentHandler = defineHandler({
  query: { '~standard': type({ consent_challenge: 'string' })['~standard'] },
  response: { '~standard': OAuth2ConsentRequestSchema['~standard'] },
})

export const putAdminOauth2AuthRequestsConsentAcceptHandler = defineHandler({
  query: { '~standard': type({ consent_challenge: 'string' })['~standard'] },
  json: { '~standard': AcceptOAuth2ConsentRequestSchema['~standard'] },
  response: { '~standard': OAuth2RedirectToSchema['~standard'] },
})

export const putAdminOauth2AuthRequestsConsentRejectHandler = defineHandler({
  query: { '~standard': type({ consent_challenge: 'string' })['~standard'] },
  json: { '~standard': RejectOAuth2RequestSchema['~standard'] },
  response: { '~standard': OAuth2RedirectToSchema['~standard'] },
})

export const putAdminOauth2AuthRequestsDeviceAcceptHandler = defineHandler({
  query: { '~standard': type({ device_challenge: 'string' })['~standard'] },
  json: { '~standard': AcceptDeviceUserCodeRequestSchema['~standard'] },
  response: { '~standard': OAuth2RedirectToSchema['~standard'] },
})

export const getAdminOauth2AuthRequestsLoginHandler = defineHandler({
  query: { '~standard': type({ login_challenge: 'string' })['~standard'] },
  response: { '~standard': OAuth2LoginRequestSchema['~standard'] },
})

export const putAdminOauth2AuthRequestsLoginAcceptHandler = defineHandler({
  query: { '~standard': type({ login_challenge: 'string' })['~standard'] },
  json: { '~standard': AcceptOAuth2LoginRequestSchema['~standard'] },
  response: { '~standard': OAuth2RedirectToSchema['~standard'] },
})

export const putAdminOauth2AuthRequestsLoginRejectHandler = defineHandler({
  query: { '~standard': type({ login_challenge: 'string' })['~standard'] },
  json: { '~standard': RejectOAuth2RequestSchema['~standard'] },
  response: { '~standard': OAuth2RedirectToSchema['~standard'] },
})

export const getAdminOauth2AuthRequestsLogoutHandler = defineHandler({
  query: { '~standard': type({ logout_challenge: 'string' })['~standard'] },
  response: { '~standard': OAuth2LogoutRequestSchema['~standard'] },
})

export const putAdminOauth2AuthRequestsLogoutAcceptHandler = defineHandler({
  query: { '~standard': type({ logout_challenge: 'string' })['~standard'] },
  response: { '~standard': OAuth2RedirectToSchema['~standard'] },
})

export const putAdminOauth2AuthRequestsLogoutRejectHandler = defineHandler({
  query: { '~standard': type({ logout_challenge: 'string' })['~standard'] },
})

export const getAdminOauth2AuthSessionsConsentHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
    })['~standard'],
  },
  response: { '~standard': OAuth2ConsentSessionsSchema['~standard'] },
})

export const deleteAdminOauth2AuthSessionsConsentHandler = defineHandler({
  query: {
    '~standard': type({
      'subject?': 'string',
      'client?': 'string',
      'consent_request_id?': 'string',
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const deleteAdminOauth2AuthSessionsLoginHandler = defineHandler({
  query: { '~standard': type({ 'subject?': 'string', 'sid?': 'string' })['~standard'] },
})

export const postAdminOauth2IntrospectHandler = defineHandler({
  form: {
    '~standard': type({
      'scope?': type('string').describe(
        'An optional, space separated list of required scopes. If the access token was not granted one of the\nscopes, the result of active will be false.',
      ),
      token: type('string').describe(
        'The string value of the token. For access tokens, this\nis the "access_token" value returned from the token endpoint\ndefined in OAuth 2.0. For refresh tokens, this is the "refresh_token"\nvalue returned.',
      ),
    })['~standard'],
  },
  response: { '~standard': IntrospectedOAuth2TokenSchema['~standard'] },
})

export const deleteAdminOauth2TokensHandler = defineHandler({
  query: { '~standard': type({ client_id: 'string' })['~standard'] },
})

export const getAdminTrustGrantsJwtBearerIssuersHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'page_token?': 'string',
      'issuer?': 'string',
    })['~standard'],
  },
  response: { '~standard': TrustedOAuth2JwtGrantIssuersSchema['~standard'] },
})

export const postAdminTrustGrantsJwtBearerIssuersHandler = defineHandler({
  json: { '~standard': TrustOAuth2JwtGrantIssuerSchema['~standard'] },
  response: { '~standard': TrustedOAuth2JwtGrantIssuerSchema['~standard'] },
})

export const getAdminTrustGrantsJwtBearerIssuersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TrustedOAuth2JwtGrantIssuerSchema['~standard'] },
})

export const deleteAdminTrustGrantsJwtBearerIssuersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postCredentialsHandler = defineHandler({
  json: { '~standard': CreateVerifiableCredentialRequestBodySchema['~standard'] },
  response: { '~standard': VerifiableCredentialResponseSchema['~standard'] },
})

export const getHealthAliveHandler = defineHandler({
  response: { '~standard': HealthStatusSchema['~standard'] },
})

export const getHealthReadyHandler = defineHandler({
  response: {
    '~standard': type({ 'status?': type('string').describe('Always "ok".') })['~standard'],
  },
})

export const getOauth2AuthHandler = defineHandler({})

export const postOauth2DeviceAuthHandler = defineHandler({
  response: { '~standard': DeviceAuthorizationSchema['~standard'] },
})

export const getOauth2DeviceVerifyHandler = defineHandler({})

export const postOauth2RegisterHandler = defineHandler({
  json: { '~standard': OAuth2ClientSchema['~standard'] },
  response: { '~standard': OAuth2ClientSchema['~standard'] },
})

export const getOauth2RegisterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': OAuth2ClientSchema['~standard'] },
})

export const putOauth2RegisterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': OAuth2ClientSchema['~standard'] },
  response: { '~standard': OAuth2ClientSchema['~standard'] },
})

export const deleteOauth2RegisterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postOauth2RevokeHandler = defineHandler({
  form: {
    '~standard': type({ 'client_id?': 'string', 'client_secret?': 'string', token: 'string' })[
      '~standard'
    ],
  },
})

export const getOauth2SessionsLogoutHandler = defineHandler({})

export const postOauth2TokenHandler = defineHandler({
  form: {
    '~standard': type({
      'client_id?': 'string',
      'code?': 'string',
      grant_type: 'string',
      'redirect_uri?': 'string',
      'refresh_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': OAuth2TokenExchangeSchema['~standard'] },
})

export const getUserinfoHandler = defineHandler({
  response: { '~standard': OidcUserInfoSchema['~standard'] },
})

export const getVersionHandler = defineHandler({
  response: {
    '~standard': type({ 'version?': type('string').describe('The version of Ory Hydra.') })[
      '~standard'
    ],
  },
})
