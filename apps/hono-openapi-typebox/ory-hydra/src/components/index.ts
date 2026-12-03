import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const VerifiableCredentialProofSchema = Type.Object(
  { jwt: Type.Optional(Type.String()), proof_type: Type.Optional(Type.String()) },
  { ref: 'VerifiableCredentialProof' },
)

export type VerifiableCredentialProof = Static<typeof VerifiableCredentialProofSchema>

export const CreateVerifiableCredentialRequestBodySchema = Type.Object(
  {
    format: Type.Optional(Type.String()),
    proof: Type.Optional(VerifiableCredentialProofSchema),
    types: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'CreateVerifiableCredentialRequestBody' },
)

export type CreateVerifiableCredentialRequestBody = Static<
  typeof CreateVerifiableCredentialRequestBodySchema
>

export const DefaultErrorSchema = Type.Any({
  ref: 'DefaultError',
  description:
    'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
})

export type DefaultError = Static<typeof DefaultErrorSchema>

export const NullDurationSchema = Type.String({
  ref: 'NullDuration',
  pattern: '^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$',
  description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
})

export type NullDuration = Static<typeof NullDurationSchema>

export const JsonWebKeySchema = Type.Object(
  {
    alg: Type.String({
      description:
        'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
      examples: ['RS256'],
    }),
    crv: Type.Optional(Type.String({ examples: ['P-256'] })),
    d: Type.Optional(
      Type.String({
        examples: [
          'T_N8I-6He3M8a7X1vWt6TGIx4xB_GP3Mb4SsZSA4v-orvJzzRiQhLlRR81naWYxfQAYt5isDI6_C2L9bdWo4FFPjGQFvNoRX-_sBJyBI_rl-TBgsZYoUlAj3J92WmY2inbA-PwyJfsaIIDceYBC-eX-xiCu6qMqkZi3MwQAFL6bMdPEM0z4JBcwFT3VdiWAIRUuACWQwrXMq672x7fMuaIaHi7XDGgt1ith23CLfaREmJku9PQcchbt_uEY-hqrFY6ntTtS4paWWQj86xLL94S-Tf6v6xkL918PfLSOTq6XCzxvlFwzBJqApnAhbwqLjpPhgUG04EDRrqrSBc5Y1BLevn6Ip5h1AhessBp3wLkQgz_roeckt-ybvzKTjESMuagnpqLvOT7Y9veIug2MwPJZI2VjczRc1vzMs25XrFQ8DpUy-bNdp89TmvAXwctUMiJdgHloJw23Cv03gIUAkDnsTqZmkpbIf-crpgNKFmQP_EDKoe8p_PXZZgfbRri3NoEVGP7Mk6yEu8LjJhClhZaBNjuWw2-KlBfOA3g79mhfBnkInee5KO9mGR50qPk1V-MorUYNTFMZIm0kFE6eYVWFBwJHLKYhHU34DoiK1VP-svZpC2uAMFNA_UJEwM9CQ2b8qe4-5e9aywMvwcuArRkAB5mBIfOaOJao3mfukKAE',
        ],
      }),
    ),
    dp: Type.Optional(
      Type.String({
        examples: [
          'G4sPXkc6Ya9y8oJW9_ILj4xuppu0lzi_H7VTkS8xj5SdX3coE0oimYwxIi2emTAue0UOa5dpgFGyBJ4c8tQ2VF402XRugKDTP8akYhFo5tAA77Qe_NmtuYZc3C3m3I24G2GvR5sSDxUyAN2zq8Lfn9EUms6rY3Ob8YeiKkTiBj0',
        ],
      }),
    ),
    dq: Type.Optional(
      Type.String({
        examples: [
          's9lAH9fggBsoFR8Oac2R_E2gw282rT2kGOAhvIllETE1efrA6huUUvMfBcMpn8lqeW6vzznYY5SSQF7pMdC_agI3nG8Ibp1BUb0JUiraRNqUfLhcQb_d9GF4Dh7e74WbRsobRonujTYN1xCaP6TO61jvWrX-L18txXw494Q_cgk',
        ],
      }),
    ),
    e: Type.Optional(Type.String({ examples: ['AQAB'] })),
    k: Type.Optional(Type.String({ examples: ['GawgguFyGrWKav7AX4VKUg'] })),
    kid: Type.String({
      description:
        'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
      examples: ['1603dfe0af8f4596'],
    }),
    kty: Type.String({
      description:
        'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
      examples: ['RSA'],
    }),
    n: Type.Optional(
      Type.String({
        examples: [
          'vTqrxUyQPl_20aqf5kXHwDZrel-KovIp8s7ewJod2EXHl8tWlRB3_Rem34KwBfqlKQGp1nqah-51H4Jzruqe0cFP58hPEIt6WqrvnmJCXxnNuIB53iX_uUUXXHDHBeaPCSRoNJzNysjoJ30TIUsKBiirhBa7f235PXbKiHducLevV6PcKxJ5cY8zO286qJLBWSPm-OIevwqsIsSIH44Qtm9sioFikhkbLwoqwWORGAY0nl6XvVOlhADdLjBSqSAeT1FPuCDCnXwzCDR8N9IFB_IjdStFkC-rVt2K5BYfPd0c3yFp_vHR15eRd0zJ8XQ7woBC8Vnsac6Et1pKS59pX6256DPWu8UDdEOolKAPgcd_g2NpA76cAaF_jcT80j9KrEzw8Tv0nJBGesuCjPNjGs_KzdkWTUXt23Hn9QJsdc1MZuaW0iqXBepHYfYoqNelzVte117t4BwVp0kUM6we0IqyXClaZgOI8S-WDBw2_Ovdm8e5NmhYAblEVoygcX8Y46oH6bKiaCQfKCFDMcRgChme7AoE1yZZYsPbaG_3IjPrC4LBMHQw8rM9dWjJ8ImjicvZ1pAm0dx-KHCP3y5PVKrxBDf1zSOsBRkOSjB8TPODnJMz6-jd5hTtZxpZPwPoIdCanTZ3ZD6uRBpTmDwtpRGm63UQs1m5FWPwb0T2IF0',
        ],
      }),
    ),
    p: Type.Optional(
      Type.String({
        examples: [
          '6NbkXwDWUhi-eR55Cgbf27FkQDDWIamOaDr0rj1q0f1fFEz1W5A_09YvG09Fiv1AO2-D8Rl8gS1Vkz2i0zCSqnyy8A025XOcRviOMK7nIxE4OH_PEsko8dtIrb3TmE2hUXvCkmzw9EsTF1LQBOGC6iusLTXepIC1x9ukCKFZQvdgtEObQ5kzd9Nhq-cdqmSeMVLoxPLd1blviVT9Vm8-y12CtYpeJHOaIDtVPLlBhJiBoPKWg3vxSm4XxIliNOefqegIlsmTIa3MpS6WWlCK3yHhat0Q-rRxDxdyiVdG_wzJvp0Iw_2wms7pe-PgNPYvUWH9JphWP5K38YqEBiJFXQ',
        ],
      }),
    ),
    q: Type.Optional(
      Type.String({
        examples: [
          '0A1FmpOWR91_RAWpqreWSavNaZb9nXeKiBo0DQGBz32DbqKqQ8S4aBJmbRhJcctjCLjain-ivut477tAUMmzJwVJDDq2MZFwC9Q-4VYZmFU4HJityQuSzHYe64RjN-E_NQ02TWhG3QGW6roq6c57c99rrUsETwJJiwS8M5p15Miuz53DaOjv-uqqFAFfywN5WkxHbraBcjHtMiQuyQbQqkCFh-oanHkwYNeytsNhTu2mQmwR5DR2roZ2nPiFjC6nsdk-A7E3S3wMzYYFw7jvbWWoYWo9vB40_MY2Y0FYQSqcDzcBIcq_0tnnasf3VW4Fdx6m80RzOb2Fsnln7vKXAQ',
        ],
      }),
    ),
    qi: Type.Optional(
      Type.String({
        examples: [
          'GyM_p6JrXySiz1toFgKbWV-JdI3jQ4ypu9rbMWx3rQJBfmt0FoYzgUIZEVFEcOqwemRN81zoDAaa-Bk0KWNGDjJHZDdDmFhW3AN7lI-puxk_mHZGJ11rxyR8O55XLSe3SPmRfKwZI6yU24ZxvQKFYItdldUKGzO6Ia6zTKhAVRU',
        ],
      }),
    ),
    use: Type.String({
      description:
        'Use ("public key use") identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
      examples: ['sig'],
    }),
    x: Type.Optional(Type.String({ examples: ['f83OJ3D2xF1Bg8vub9tLe1gHMzV76e8Tus9uPHvRVEU'] })),
    x5c: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
      }),
    ),
    y: Type.Optional(Type.String({ examples: ['x_FEzRu9m36HLN_tue659LNpXW6pCyStikYjKIWI5a0'] })),
  },
  { ref: 'jsonWebKey' },
)

export type JsonWebKey = Static<typeof JsonWebKeySchema>

export const JsonWebKeySetSchema = Type.Object(
  {
    keys: Type.Optional(
      Type.Array(JsonWebKeySchema, {
        description:
          'List of JSON Web Keys\n\nThe value of the "keys" parameter is an array of JSON Web Key (JWK)\nvalues. By default, the order of the JWK values within the array does\nnot imply an order of preference among them, although applications\nof JWK Sets can choose to assign a meaning to the order for their\npurposes, if desired.',
      }),
    ),
  },
  { ref: 'jsonWebKeySet', description: 'JSON Web Key Set' },
)

export type JsonWebKeySet = Static<typeof JsonWebKeySetSchema>

export const JSONRawMessageSchema = Type.Any({ ref: 'JSONRawMessage' })

export type JSONRawMessage = Static<typeof JSONRawMessageSchema>

export const OAuth2ClientSchema = Type.Object(
  {
    access_token_strategy: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Access Token Strategy\n\nAccessTokenStrategy is the strategy used to generate access tokens.\nValid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.com/docs/oauth2-oidc/jwt-access-token\nSetting the strategy here overrides the global setting in `strategies.access_token`.',
      }),
    ),
    allowed_cors_origins: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "OAuth 2.0 Client Allowed CORS Origins\n\nOne or more URLs (scheme://host[:port]) which are allowed to make CORS requests\nto the /oauth/token endpoint. If this array is empty, the server's CORS origin configuration (`CORS_ALLOWED_ORIGINS`)\nwill be used instead. If this array is set, the allowed origins are appended to the server's CORS origin configuration.\nBe aware that environment variable `CORS_ENABLED` MUST be set to `true` for this to work.",
      }),
    ),
    audience: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OAuth 2.0 Client Audience\n\nAn allow-list defining the audiences this client is allowed to request tokens for. An audience limits\nthe applicability of an OAuth 2.0 Access Token to, for example, certain API endpoints. The value is a list\nof URLs. URLs MUST NOT contain whitespaces.',
        examples: ['https://mydomain.com/api/users, https://mydomain.com/api/posts'],
      }),
    ),
    authorization_code_grant_access_token_lifespan: Type.Optional(NullDurationSchema),
    authorization_code_grant_id_token_lifespan: Type.Optional(NullDurationSchema),
    authorization_code_grant_refresh_token_lifespan: Type.Optional(NullDurationSchema),
    backchannel_logout_session_required: Type.Optional(
      Type.Boolean({
        description:
          'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout\nToken to identify the RP session with the OP when the backchannel_logout_uri is used.\nIf omitted, the default value is false.',
      }),
    ),
    backchannel_logout_uri: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Back-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
      }),
    ),
    client_credentials_grant_access_token_lifespan: Type.Optional(NullDurationSchema),
    client_id: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client ID\n\nThe ID is immutable. If no ID is provided, a UUID4 will be generated.',
      }),
    ),
    client_name: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client Name\n\nThe human-readable name of the client to be presented to the\nend-user during authorization.',
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client Secret\n\nThe secret will be included in the create request as cleartext, and then\nnever again. The secret is kept in hashed format and is not recoverable once lost.',
      }),
    ),
    client_secret_expires_at: Type.Optional(
      Type.Integer({
        description:
          'OAuth 2.0 Client Secret Expires At\n\nThe field is currently not supported and its value is always 0.',
      }),
    ),
    client_uri: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client URI\n\nClientURI is a URL string of a web page providing information about the client.\nIf present, the server SHOULD display this URL to the end-user in\na clickable fashion.',
      }),
    ),
    contacts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OAuth 2.0 Client Contact\n\nAn array of strings representing ways to contact people responsible\nfor this client, typically email addresses.',
        examples: ['help@example.org'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "OAuth 2.0 Client Creation Date\n\nCreatedAt returns the timestamp of the client's creation.",
      }),
    ),
    device_authorization_grant_access_token_lifespan: Type.Optional(NullDurationSchema),
    device_authorization_grant_id_token_lifespan: Type.Optional(NullDurationSchema),
    device_authorization_grant_refresh_token_lifespan: Type.Optional(NullDurationSchema),
    frontchannel_logout_session_required: Type.Optional(
      Type.Boolean({
        description:
          'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be\nincluded to identify the RP session with the OP when the frontchannel_logout_uri is used.\nIf omitted, the default value is false.',
      }),
    ),
    frontchannel_logout_uri: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Front-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query\nparameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the\nrequest and to determine which of the potentially multiple sessions is to be logged out; if either is\nincluded, both MUST be.',
      }),
    ),
    grant_types: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OAuth 2.0 Client Grant Types\n\nAn array of OAuth 2.0 grant types the client is allowed to use. Can be one\nof:\n\nClient Credentials Grant: `client_credentials`\nAuthorization Code Grant: `authorization_code`\nOpenID Connect Implicit Grant (deprecated!): `implicit`\nRefresh Token Grant: `refresh_token`\nOAuth 2.0 Token Exchange: `urn:ietf:params:oauth:grant-type:jwt-bearer`\nOAuth 2.0 Device Code Grant: `urn:ietf:params:oauth:grant-type:device_code`',
      }),
    ),
    implicit_grant_access_token_lifespan: Type.Optional(NullDurationSchema),
    implicit_grant_id_token_lifespan: Type.Optional(NullDurationSchema),
    jwks: Type.Optional(JsonWebKeySetSchema),
    jwks_uri: Type.Optional(
      Type.String({
        description:
          "OAuth 2.0 Client JSON Web Key Set URL\n\nURL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains\nthe signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the\nClient's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing\nand encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced\nJWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both\nsignatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used\nto provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST\nmatch those in the certificate.",
      }),
    ),
    jwt_bearer_grant_access_token_lifespan: Type.Optional(NullDurationSchema),
    logo_uri: Type.Optional(
      Type.String({
        description: "OAuth 2.0 Client Logo URI\n\nA URL string referencing the client's logo.",
      }),
    ),
    metadata: Type.Optional(JSONRawMessageSchema),
    owner: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client Owner\n\nOwner is a string identifying the owner of the OAuth 2.0 Client.',
      }),
    ),
    policy_uri: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client Policy URI\n\nPolicyURI is a URL string that points to a human-readable privacy policy document\nthat describes how the deployment organization collects, uses,\nretains, and discloses personal data.',
      }),
    ),
    post_logout_redirect_uris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Allowed Post-Redirect Logout URIs\n\nArray of URLs supplied by the RP to which it MAY request that the End-User's User Agent be redirected using the\npost_logout_redirect_uri parameter after a logout has been performed.",
      }),
    ),
    redirect_uris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OAuth 2.0 Client Redirect URIs\n\nRedirectURIs is an array of allowed redirect urls for the client.',
        examples: ['http://mydomain/oauth/callback'],
      }),
    ),
    refresh_token_grant_access_token_lifespan: Type.Optional(NullDurationSchema),
    refresh_token_grant_id_token_lifespan: Type.Optional(NullDurationSchema),
    refresh_token_grant_refresh_token_lifespan: Type.Optional(NullDurationSchema),
    registration_access_token: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Dynamic Client Registration Access Token\n\nRegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client\nusing Dynamic Client Registration.',
      }),
    ),
    registration_client_uri: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Dynamic Client Registration URL\n\nRegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
      }),
    ),
    request_object_signing_alg: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Request Object Signing Algorithm\n\nJWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects\nfrom this Client MUST be rejected, if not signed with this algorithm.',
      }),
    ),
    request_uris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OpenID Connect Request URIs\n\nArray of request_uri values that are pre-registered by the RP for use at the OP. Servers MAY cache the\ncontents of the files referenced by these URIs and not retrieve them at the time they are used in a request.\nOPs can require that request_uri values used be pre-registered with the require_request_uri_registration\ndiscovery parameter.',
      }),
    ),
    response_types: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OAuth 2.0 Client Response Types\n\nAn array of the OAuth 2.0 response type strings that the client can\nuse at the authorization endpoint. Possible values are:\n\n`code` for Authorization Code Grant.\n`token` or `id_token` or `token id_token` for OpenID Connect Implicit Grant (not recommended).\n`code token` or `code id_token` or `code token id_token` for OpenID Connect Hybrid Flow (not recommended).',
      }),
    ),
    scope: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client Scope\n\nScope is a string containing a space-separated list of scope values (as\ndescribed in Section 3.3 of OAuth 2.0 [RFC6749]) that the client\ncan use when requesting access tokens.',
        examples: ['scope1 scope-2 scope.3 scope:4'],
      }),
    ),
    sector_identifier_uri: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Sector Identifier URI\n\nURL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a\nfile with a single JSON array of redirect_uri values.',
      }),
    ),
    skip_consent: Type.Optional(
      Type.Boolean({
        description:
          'SkipConsent skips the consent screen for this client. This field can only\nbe set from the admin API.',
      }),
    ),
    skip_logout_consent: Type.Optional(
      Type.Boolean({
        description:
          'SkipLogoutConsent skips the logout consent screen for this client. This field can only\nbe set from the admin API.',
      }),
    ),
    subject_type: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Subject Type\n\nThe `subject_types_supported` Discovery parameter contains a\nlist of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
      }),
    ),
    token_endpoint_auth_method: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Token Endpoint Authentication Method\n\nRequested Client Authentication method for the Token Endpoint. The options are:\n\n`client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header.\n`client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body.\n`private_key_jwt`: Use JSON Web Tokens to authenticate the client.\n`none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
        default: 'client_secret_basic',
      }),
    ),
    token_endpoint_auth_signing_alg: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Token Endpoint Signing Algorithm\n\nRequested Client Authentication signing algorithm for the Token Endpoint.',
      }),
    ),
    tos_uri: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client Terms of Service URI\n\nA URL string pointing to a human-readable terms of service\ndocument for the client that describes a contractual relationship\nbetween the end-user and the client that the end-user accepts when\nauthorizing the client.',
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'OAuth 2.0 Client Last Update Date\n\nUpdatedAt returns the timestamp of the last update.',
      }),
    ),
    userinfo_signed_response_alg: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Request Userinfo Signed Response Algorithm\n\nJWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT\n[JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims\nas a UTF-8 encoded JSON object using the application/json content-type.',
      }),
    ),
  },
  {
    ref: 'oAuth2Client',
    description:
      'OAuth 2.0 Clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
  },
)

export type OAuth2Client = Static<typeof OAuth2ClientSchema>

export const NullTime2Schema = Type.String({ ref: 'nullTime', format: 'date-time' })

export type NullTime2 = Static<typeof NullTime2Schema>

export const DeviceUserAuthRequestSchema = Type.Object(
  {
    challenge: Type.String({
      description:
        'ID is the identifier ("device challenge") of the device grant request. It is used to\nidentify the session.',
    }),
    client: Type.Optional(OAuth2ClientSchema),
    handled_at: Type.Optional(NullTime2Schema),
    request_url: Type.Optional(
      Type.String({
        description: 'RequestURL is the original Device Authorization URL requested.',
      }),
    ),
    requested_access_token_audience: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
      }),
    ),
    requested_scope: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
      }),
    ),
  },
  { ref: 'DeviceUserAuthRequest' },
)

export type DeviceUserAuthRequest = Static<typeof DeviceUserAuthRequestSchema>

export const NullBoolSchema = Type.Union([Type.Boolean({ ref: 'NullBool' }), Type.Null()])

export type NullBool = Static<typeof NullBoolSchema>

export const NullIntSchema = Type.Union([Type.Integer({ ref: 'NullInt' }), Type.Null()])

export type NullInt = Static<typeof NullIntSchema>

export const NullStringSchema = Type.Union([Type.String({ ref: 'NullString' }), Type.Null()])

export type NullString = Static<typeof NullStringSchema>

export const NullTimeSchema = Type.Union([
  Type.String({ ref: 'NullTime', format: 'date-time' }),
  Type.Null(),
])

export type NullTime = Static<typeof NullTimeSchema>

export const NullUUIDSchema = Type.Union([Type.String({ ref: 'NullUUID' }), Type.Null()])

export type NullUUID = Static<typeof NullUUIDSchema>

export const RFC6749ErrorJsonSchema = Type.Object(
  {
    error: Type.Optional(Type.String()),
    error_debug: Type.Optional(Type.String()),
    error_description: Type.Optional(Type.String()),
    error_hint: Type.Optional(Type.String()),
    status_code: Type.Optional(Type.Integer()),
  },
  { ref: 'RFC6749ErrorJson' },
)

export type RFC6749ErrorJson = Static<typeof RFC6749ErrorJsonSchema>

export const TimeSchema = Type.String({ ref: 'Time', format: 'date-time' })

export type Time = Static<typeof TimeSchema>

export const UUIDSchema = Type.String({ ref: 'UUID' })

export type UUID = Static<typeof UUIDSchema>

export const AcceptDeviceUserCodeRequestSchema = Type.Object(
  { user_code: Type.Optional(Type.String()) },
  {
    ref: 'acceptDeviceUserCodeRequest',
    description: 'Contains information on an device verification',
  },
)

export type AcceptDeviceUserCodeRequest = Static<typeof AcceptDeviceUserCodeRequestSchema>

export const AcceptOAuth2ConsentRequestSessionSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.Any({
        description:
          'AccessToken sets session data for the access and refresh token, as well as any future tokens issued by the\nrefresh grant. Keep in mind that this data will be available to anyone performing OAuth 2.0 Challenge Introspection.\nIf only your services can perform OAuth 2.0 Challenge Introspection, this is usually fine. But if third parties\ncan access that endpoint as well, sensitive data from the session might be exposed to them. Use with care!',
      }),
    ),
    id_token: Type.Optional(
      Type.Any({
        description:
          "IDToken sets session data for the OpenID Connect ID token. Keep in mind that the session'id payloads are readable\nby anyone that has access to the ID Challenge. Use with care!",
      }),
    ),
  },
  { ref: 'acceptOAuth2ConsentRequestSession' },
)

export type AcceptOAuth2ConsentRequestSession = Static<
  typeof AcceptOAuth2ConsentRequestSessionSchema
>

export const AcceptOAuth2ConsentRequestSchema = Type.Object(
  {
    context: Type.Optional(JSONRawMessageSchema),
    grant_access_token_audience: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'GrantedAudience sets the audience the user authorized the client to use. Should be a subset of `requested_access_token_audience`.',
      }),
    ),
    grant_scope: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'GrantScope sets the scope the user authorized the client to use. Should be a subset of `requested_scope`.',
      }),
    ),
    remember: Type.Optional(
      Type.Boolean({
        description:
          'Remember, if set to true, tells ORY Hydra to remember this consent authorization and reuse it if the same\nclient asks the same user for the same, or a subset of, scope.',
      }),
    ),
    remember_for: Type.Optional(
      Type.Integer({
        description:
          'RememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
      }),
    ),
    session: Type.Optional(AcceptOAuth2ConsentRequestSessionSchema),
  },
  { ref: 'acceptOAuth2ConsentRequest' },
)

export type AcceptOAuth2ConsentRequest = Static<typeof AcceptOAuth2ConsentRequestSchema>

export const AcceptOAuth2LoginRequestSchema = Type.Object(
  {
    acr: Type.Optional(
      Type.String({
        description:
          'ACR sets the Authentication AuthorizationContext Class Reference value for this authentication session. You can use it\nto express that, for example, a user authenticated using two-factor authentication.',
      }),
    ),
    amr: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'AMR sets the Authentication Methods References value for this\nauthentication session. You can use it to specify the method a user used to\nauthenticate. For example, if the acr indicates a user used two-factor\nauthentication, the amr can express they used a software-secured key.',
      }),
    ),
    context: Type.Optional(JSONRawMessageSchema),
    extend_session_lifespan: Type.Optional(
      Type.Boolean({
        description:
          'Extend OAuth2 authentication session lifespan\n\nIf set to `true`, the OAuth2 authentication cookie lifespan is extended. This is for example useful if you want the user to be able to use `prompt=none` continuously.\n\nThis value can only be set to `true` if the user has an authentication, which is the case if the `skip` value is `true`.',
      }),
    ),
    force_subject_identifier: Type.Optional(
      Type.String({
        description:
          'ForceSubjectIdentifier forces the "pairwise" user ID of the end-user that authenticated. The "pairwise" user ID refers to the\n(Pairwise Identifier Algorithm)[http://openid.net/specs/openid-connect-core-1_0.html#PairwiseAlg] of the OpenID\nConnect specification. It allows you to set an obfuscated subject ("user") identifier that is unique to the client.\n\nPlease note that this changes the user ID on endpoint /userinfo and sub claim of the ID Token. It does not change the\nsub claim in the OAuth 2.0 Introspection.\n\nPer default, ORY Hydra handles this value with its own algorithm. In case you want to set this yourself\nyou can use this field. Please note that setting this field has no effect if `pairwise` is not configured in\nORY Hydra or the OAuth 2.0 Client does not expect a pairwise identifier (set via `subject_type` key in the client\'s\nconfiguration).\n\nPlease also be aware that ORY Hydra is unable to properly compute this value during authentication. This implies\nthat you have to compute this value on every authentication process (probably depending on the client ID or some\nother unique value).\n\nIf you fail to compute the proper value, then authentication processes which have id_token_hint set might fail.',
      }),
    ),
    identity_provider_session_id: Type.Optional(
      Type.String({
        description:
          'IdentityProviderSessionID is the session ID of the end-user that authenticated.\nIf specified, we will use this value to propagate the logout.',
      }),
    ),
    remember: Type.Optional(
      Type.Boolean({
        description:
          'Remember, if set to true, tells Ory Hydra to remember this user by telling the user agent (browser) to store\na cookie with authentication data. If the same user performs another OAuth 2.0 Authorization Request, they\nwill not be asked to log in again.',
      }),
    ),
    remember_for: Type.Optional(
      Type.Integer({
        description:
          'RememberFor sets how long the authentication should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered for the duration of the browser session (using a session cookie).',
      }),
    ),
    subject: Type.String({
      description: 'Subject is the user ID of the end-user that authenticated.',
    }),
  },
  { ref: 'acceptOAuth2LoginRequest' },
)

export type AcceptOAuth2LoginRequest = Static<typeof AcceptOAuth2LoginRequestSchema>

export const CreateJsonWebKeySetSchema = Type.Object(
  {
    alg: Type.String({
      description:
        'JSON Web Key Algorithm\n\nThe algorithm to be used for creating the key. Supports `RS256`, `ES256`, `ES512`, `HS512`, and `HS256`.',
    }),
    kid: Type.String({ description: 'JSON Web Key ID\n\nThe Key ID of the key to be created.' }),
    use: Type.String({
      description:
        'JSON Web Key Use\n\nThe "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Valid values are "enc" and "sig".',
    }),
  },
  { ref: 'createJsonWebKeySet', description: 'Create JSON Web Key Set Request Body' },
)

export type CreateJsonWebKeySet = Static<typeof CreateJsonWebKeySetSchema>

export const CredentialSupportedDraft00Schema = Type.Object(
  {
    cryptographic_binding_methods_supported: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OpenID Connect Verifiable Credentials Cryptographic Binding Methods Supported\n\nContains a list of cryptographic binding methods supported for signing the proof.',
      }),
    ),
    cryptographic_suites_supported: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OpenID Connect Verifiable Credentials Cryptographic Suites Supported\n\nContains a list of cryptographic suites methods supported for signing the proof.',
      }),
    ),
    format: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Verifiable Credentials Format\n\nContains the format that is supported by this authorization server.',
      }),
    ),
    types: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OpenID Connect Verifiable Credentials Types\n\nContains the types of verifiable credentials supported.',
      }),
    ),
  },
  {
    ref: 'credentialSupportedDraft00',
    description: 'Includes information about the supported verifiable credentials.',
  },
)

export type CredentialSupportedDraft00 = Static<typeof CredentialSupportedDraft00Schema>

export const DeviceAuthorizationSchema = Type.Object(
  {
    device_code: Type.Optional(
      Type.String({
        description: 'The device verification code.',
        examples: ['ory_dc_smldfksmdfkl.mslkmlkmlk'],
      }),
    ),
    expires_in: Type.Optional(
      Type.Integer({
        description: 'The lifetime in seconds of the "device_code" and "user_code".',
        examples: [16830],
      }),
    ),
    interval: Type.Optional(
      Type.Integer({
        description:
          'The minimum amount of time in seconds that the client\nSHOULD wait between polling requests to the token endpoint.  If no\nvalue is provided, clients MUST use 5 as the default.',
        examples: [5],
      }),
    ),
    user_code: Type.Optional(
      Type.String({ description: 'The end-user verification code.', examples: ['AAAAAA'] }),
    ),
    verification_uri: Type.Optional(
      Type.String({
        description:
          'The end-user verification URI on the authorization\nserver.  The URI should be short and easy to remember as end users\nwill be asked to manually type it into their user agent.',
        examples: ['https://auth.ory.sh/tv'],
      }),
    ),
    verification_uri_complete: Type.Optional(
      Type.String({
        description:
          'A verification URI that includes the "user_code" (or\nother information with the same function as the "user_code"),\nwhich is designed for non-textual transmission.',
        examples: ['https://auth.ory.sh/tv?user_code=AAAAAA'],
      }),
    ),
  },
  { ref: 'deviceAuthorization', description: "# Ory's OAuth 2.0 Device Authorization API" },
)

export type DeviceAuthorization = Static<typeof DeviceAuthorizationSchema>

export const ErrorOAuth2Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'Error' })),
    error_debug: Type.Optional(
      Type.String({ description: 'Error Debug Information\n\nOnly available in dev mode.' }),
    ),
    error_description: Type.Optional(Type.String({ description: 'Error Description' })),
    error_hint: Type.Optional(
      Type.String({
        description: 'Error Hint\n\nHelps the user identify the error cause.',
        examples: ['The redirect URL is not allowed.'],
      }),
    ),
    status_code: Type.Optional(Type.Integer({ description: 'HTTP Status Code', examples: [401] })),
  },
  { ref: 'errorOAuth2', description: 'Error' },
)

export type ErrorOAuth2 = Static<typeof ErrorOAuth2Schema>

export const GenericErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'The status code', examples: [404] })),
    debug: Type.Optional(
      Type.String({
        description:
          'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
        examples: ['SQL field "foo" is not a bool.'],
      }),
    ),
    details: Type.Optional(Type.Any({ description: 'Further error details' })),
    id: Type.Optional(
      Type.String({
        description:
          'The error ID\n\nUseful when trying to identify various errors in application logic.',
      }),
    ),
    message: Type.String({
      description: "Error message\n\nThe error's message.",
      examples: ['The resource could not be found'],
    }),
    reason: Type.Optional(
      Type.String({
        description: 'A human-readable reason for the error',
        examples: ['User with ID 1234 does not exist.'],
      }),
    ),
    request: Type.Optional(
      Type.String({
        description:
          'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
        examples: ['d7ef54b1-ec15-46e6-bccb-524b82c035e6'],
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status description', examples: ['Not Found'] }),
    ),
  },
  { ref: 'genericError' },
)

export type GenericError = Static<typeof GenericErrorSchema>

export const HealthNotReadyStatusSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Errors contains a list of errors that caused the not ready status.',
      }),
    ),
  },
  { ref: 'healthNotReadyStatus' },
)

export type HealthNotReadyStatus = Static<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = Type.Object(
  { status: Type.Optional(Type.String({ description: 'Status always contains "ok".' })) },
  { ref: 'healthStatus' },
)

export type HealthStatus = Static<typeof HealthStatusSchema>

export const IntrospectedOAuth2TokenSchema = Type.Object(
  {
    active: Type.Boolean({
      description:
        'Active is a boolean indicator of whether or not the presented token\nis currently active.  The specifics of a token\'s "active" state\nwill vary depending on the implementation of the authorization\nserver and the information it keeps about its tokens, but a "true"\nvalue return for the "active" property will generally indicate\nthat a given token has been issued by this authorization server,\nhas not been revoked by the resource owner, and is within its\ngiven time window of validity (e.g., after its issuance time and\nbefore its expiration time).',
    }),
    aud: Type.Optional(
      Type.Array(Type.String(), {
        description: "Audience contains a list of the token's intended audiences.",
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          'ID is a client identifier for the OAuth 2.0 client that\nrequested this token.',
      }),
    ),
    exp: Type.Optional(
      Type.Integer({
        description:
          'Expires at is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token will expire.',
      }),
    ),
    ext: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Extra is arbitrary data set by the session.',
      }),
    ),
    iat: Type.Optional(
      Type.Integer({
        description:
          'Issued at is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token was\noriginally issued.',
      }),
    ),
    iss: Type.Optional(
      Type.String({ description: 'IssuerURL is a string representing the issuer of this token' }),
    ),
    nbf: Type.Optional(
      Type.Integer({
        description:
          'NotBefore is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token is not to be\nused before.',
      }),
    ),
    obfuscated_subject: Type.Optional(
      Type.String({
        description:
          'ObfuscatedSubject is set when the subject identifier algorithm was set to "pairwise" during authorization.\nIt is the `sub` value of the ID Token that was issued.',
      }),
    ),
    scope: Type.Optional(
      Type.String({
        description:
          'Scope is a JSON string containing a space-separated list of\nscopes associated with this token.',
      }),
    ),
    sub: Type.Optional(
      Type.String({
        description:
          'Subject of the token, as defined in JWT [RFC7519].\nUsually a machine-readable identifier of the resource owner who\nauthorized this token.',
      }),
    ),
    token_type: Type.Optional(
      Type.String({
        description: "TokenType is the introspected token's type, typically `Bearer`.",
      }),
    ),
    token_use: Type.Optional(
      Type.String({
        description:
          "TokenUse is the introspected token's use, for example `access_token` or `refresh_token`.",
      }),
    ),
    username: Type.Optional(
      Type.String({
        description:
          'Username is a human-readable identifier for the resource owner who\nauthorized this token.',
      }),
    ),
  },
  {
    ref: 'introspectedOAuth2Token',
    description:
      "Introspection contains an access token's session data as specified by\n[IETF RFC 7662](https://tools.ietf.org/html/rfc7662)",
  },
)

export type IntrospectedOAuth2Token = Static<typeof IntrospectedOAuth2TokenSchema>

export const JsonPatchSchema = Type.Object(
  {
    from: Type.Optional(
      Type.String({
        description:
          'This field is used together with operation "move" and uses JSON Pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        examples: ['/name'],
      }),
    ),
    op: Type.String({
      description:
        'The operation to be performed. One of "add", "remove", "replace", "move", "copy", or "test".',
      examples: ['replace'],
    }),
    path: Type.String({
      description:
        'The path to the target path. Uses JSON pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
      examples: ['/name'],
    }),
    value: Type.Optional(
      Type.Any({
        description:
          'The value to be used within the operations.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        examples: ['foobar'],
      }),
    ),
  },
  { ref: 'jsonPatch', description: 'A JSONPatch document as defined by RFC 6902' },
)

export type JsonPatch = Static<typeof JsonPatchSchema>

export const JsonPatchDocumentSchema = Type.Array(JsonPatchSchema, {
  ref: 'jsonPatchDocument',
  description: 'A JSONPatchDocument request',
})

export type JsonPatchDocument = Static<typeof JsonPatchDocumentSchema>

export const KeysetPaginationRequestParametersSchema = Type.Object(
  {
    page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'Items per Page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
        default: 250,
      }),
    ),
    page_token: Type.Optional(
      Type.String({
        description:
          'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      }),
    ),
  },
  {
    ref: 'keysetPaginationRequestParameters',
    description:
      'For details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  },
)

export type KeysetPaginationRequestParameters = Static<
  typeof KeysetPaginationRequestParametersSchema
>

export const KeysetPaginationResponseHeadersSchema = Type.Object(
  {
    link: Type.Optional(
      Type.String({
        description:
          'The Link HTTP Header\n\nThe `Link` header contains a comma-delimited list of links to the following pages:\n\nfirst: The first page of results.\nnext: The next page of results.\n\nPages are omitted if they do not exist. For example, if there is no next page, the `next` link is omitted. Examples:\n\n</admin/sessions?page_size=250&page_token={last_item_uuid}; rel="first",/admin/sessions?page_size=250&page_token=>; rel="next"',
      }),
    ),
  },
  {
    ref: 'keysetPaginationResponseHeaders',
    description:
      'The `Link` HTTP header contains multiple links (`first`, `next`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/sessions?page_size=250&page_token=>; rel="first"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  },
)

export type KeysetPaginationResponseHeaders = Static<typeof KeysetPaginationResponseHeadersSchema>

export const NullInt64Schema = Type.Union([Type.Integer({ ref: 'nullInt64' }), Type.Null()])

export type NullInt64 = Static<typeof NullInt64Schema>

export const OAuth2ClientTokenLifespansSchema = Type.Object(
  {
    authorization_code_grant_access_token_lifespan: Type.Optional(NullDurationSchema),
    authorization_code_grant_id_token_lifespan: Type.Optional(NullDurationSchema),
    authorization_code_grant_refresh_token_lifespan: Type.Optional(NullDurationSchema),
    client_credentials_grant_access_token_lifespan: Type.Optional(NullDurationSchema),
    device_authorization_grant_access_token_lifespan: Type.Optional(NullDurationSchema),
    device_authorization_grant_id_token_lifespan: Type.Optional(NullDurationSchema),
    device_authorization_grant_refresh_token_lifespan: Type.Optional(NullDurationSchema),
    implicit_grant_access_token_lifespan: Type.Optional(NullDurationSchema),
    implicit_grant_id_token_lifespan: Type.Optional(NullDurationSchema),
    jwt_bearer_grant_access_token_lifespan: Type.Optional(NullDurationSchema),
    refresh_token_grant_access_token_lifespan: Type.Optional(NullDurationSchema),
    refresh_token_grant_id_token_lifespan: Type.Optional(NullDurationSchema),
    refresh_token_grant_refresh_token_lifespan: Type.Optional(NullDurationSchema),
  },
  {
    ref: 'oAuth2ClientTokenLifespans',
    description: 'Lifespans of different token types issued for this OAuth 2.0 Client.',
  },
)

export type OAuth2ClientTokenLifespans = Static<typeof OAuth2ClientTokenLifespansSchema>

export const OAuth2ConsentRequestOpenIDConnectContextSchema = Type.Object(
  {
    acr_values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'ACRValues is the Authentication AuthorizationContext Class Reference requested in the OAuth 2.0 Authorization request.\nIt is a parameter defined by OpenID Connect and expresses which level of authentication (e.g. 2FA) is required.\n\nOpenID Connect defines it as follows:\n> Requested Authentication AuthorizationContext Class Reference values. Space-separated string that specifies the acr values\nthat the Authorization Server is being requested to use for processing this Authentication Request, with the\nvalues appearing in order of preference. The Authentication AuthorizationContext Class satisfied by the authentication\nperformed is returned as the acr Claim Value, as specified in Section 2. The acr Claim is requested as a\nVoluntary Claim by this parameter.',
      }),
    ),
    display: Type.Optional(
      Type.String({
        description:
          'Display is a string value that specifies how the Authorization Server displays the authentication and consent user interface pages to the End-User.\nThe defined values are:\npage: The Authorization Server SHOULD display the authentication and consent UI consistent with a full User Agent page view. If the display parameter is not specified, this is the default display mode.\npopup: The Authorization Server SHOULD display the authentication and consent UI consistent with a popup User Agent window. The popup User Agent window should be of an appropriate size for a login-focused dialog and should not obscure the entire window that it is popping up over.\ntouch: The Authorization Server SHOULD display the authentication and consent UI consistent with a device that leverages a touch interface.\nwap: The Authorization Server SHOULD display the authentication and consent UI consistent with a "feature phone" type display.\n\nThe Authorization Server MAY also attempt to detect the capabilities of the User Agent and present an appropriate display.',
      }),
    ),
    id_token_hint_claims: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "IDTokenHintClaims are the claims of the ID Token previously issued by the Authorization Server being passed as a hint about the\nEnd-User's current or past authenticated session with the Client.",
      }),
    ),
    login_hint: Type.Optional(
      Type.String({
        description:
          'LoginHint hints about the login identifier the End-User might use to log in (if necessary).\nThis hint can be used by an RP if it first asks the End-User for their e-mail address (or other identifier)\nand then wants to pass that value as a hint to the discovered authorization service. This value MAY also be a\nphone number in the format specified for the phone_number Claim. The use of this parameter is optional.',
      }),
    ),
    ui_locales: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'UILocales is the End-User\'id preferred languages and scripts for the user interface, represented as a\nspace-separated list of BCP47 [RFC5646] language tag values, ordered by preference. For instance, the value\n"fr-CA fr en" represents a preference for French as spoken in Canada, then French (without a region designation),\nfollowed by English (without a region designation). An error SHOULD NOT result if some or all of the requested\nlocales are not supported by the OpenID Provider.',
      }),
    ),
  },
  { ref: 'oAuth2ConsentRequestOpenIDConnectContext' },
)

export type OAuth2ConsentRequestOpenIDConnectContext = Static<
  typeof OAuth2ConsentRequestOpenIDConnectContextSchema
>

export const OAuth2ConsentRequestSchema = Type.Object(
  {
    acr: Type.Optional(
      Type.String({
        description:
          'ACR represents the Authentication AuthorizationContext Class Reference value for this authentication session. You can use it\nto express that, for example, a user authenticated using two factor authentication.',
      }),
    ),
    amr: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'AMR is the Authentication Methods References value for this\nauthentication session. You can use it to specify the method a user used to\nauthenticate. For example, if the acr indicates a user used two factor\nauthentication, the amr can express they used a software-secured key.',
      }),
    ),
    challenge: Type.String({
      description: 'Challenge is used to retrieve/accept/deny the consent request.',
    }),
    client: Type.Optional(OAuth2ClientSchema),
    consent_request_id: Type.Optional(
      Type.String({ description: 'ConsentRequestID is the ID of the consent request.' }),
    ),
    context: Type.Optional(JSONRawMessageSchema),
    login_challenge: Type.Optional(
      Type.String({
        description:
          'LoginChallenge is the login challenge this consent challenge belongs to. It can be used to associate\na login and consent request in the login & consent app.',
      }),
    ),
    login_session_id: Type.Optional(
      Type.String({
        description:
          'LoginSessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag)\nthis ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false)\nthis will be a new random value. This value is used as the "sid" parameter in the ID Token and in OIDC Front-/Back-\nchannel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
      }),
    ),
    oidc_context: Type.Optional(OAuth2ConsentRequestOpenIDConnectContextSchema),
    request_url: Type.Optional(
      Type.String({
        description:
          'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which\ninitiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but\nmight come in handy if you want to deal with additional request parameters.',
      }),
    ),
    requested_access_token_audience: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
      }),
    ),
    requested_scope: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
      }),
    ),
    skip: Type.Optional(
      Type.Boolean({
        description:
          'Skip, if true, implies that the client has requested the same scopes from the same user previously.\nIf true, you must not ask the user to grant the requested scopes. You must however either allow or deny the\nconsent request using the usual API call.',
      }),
    ),
    subject: Type.Optional(
      Type.String({
        description:
          'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope\nrequested by the OAuth 2.0 client.',
      }),
    ),
  },
  { ref: 'oAuth2ConsentRequest' },
)

export type OAuth2ConsentRequest = Static<typeof OAuth2ConsentRequestSchema>

export const OAuth2ConsentSessionSchema = Type.Object(
  {
    consent_request: Type.Optional(OAuth2ConsentRequestSchema),
    consent_request_id: Type.Optional(
      Type.String({
        description:
          'ConsentRequestID is the identifier of the consent request that initiated this consent session.',
      }),
    ),
    context: Type.Optional(JSONRawMessageSchema),
    grant_access_token_audience: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Audience Granted\n\nGrantedAudience sets the audience the user authorized the client to use. Should be a subset of `requested_access_token_audience`.',
      }),
    ),
    grant_scope: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Scope Granted\n\nGrantScope sets the scope the user authorized the client to use. Should be a subset of `requested_scope`.',
      }),
    ),
    handled_at: Type.Optional(NullTime2Schema),
    remember: Type.Optional(
      Type.Boolean({
        description:
          'Remember Consent\n\nRemember, if set to true, tells ORY Hydra to remember this consent authorization and reuse it if the same\nclient asks the same user for the same, or a subset of, scope.',
      }),
    ),
    remember_for: Type.Optional(
      Type.Integer({
        description:
          'Remember Consent For\n\nRememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
      }),
    ),
    session: Type.Optional(AcceptOAuth2ConsentRequestSessionSchema),
  },
  { ref: 'oAuth2ConsentSession', description: 'A completed OAuth 2.0 Consent Session.' },
)

export type OAuth2ConsentSession = Static<typeof OAuth2ConsentSessionSchema>

export const OAuth2ConsentSessionsSchema = Type.Array(OAuth2ConsentSessionSchema, {
  ref: 'oAuth2ConsentSessions',
  description: 'List of OAuth 2.0 Consent Sessions',
})

export type OAuth2ConsentSessions = Static<typeof OAuth2ConsentSessionsSchema>

export const OAuth2LoginRequestSchema = Type.Object(
  {
    challenge: Type.String({ description: 'ID is the identifier of the login request.' }),
    client: OAuth2ClientSchema,
    oidc_context: Type.Optional(OAuth2ConsentRequestOpenIDConnectContextSchema),
    request_url: Type.String({
      description:
        'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which\ninitiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but\nmight come in handy if you want to deal with additional request parameters.',
    }),
    requested_access_token_audience: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
      }),
    ),
    requested_scope: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
      }),
    ),
    session_id: Type.Optional(
      Type.String({
        description:
          'SessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag)\nthis ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false)\nthis will be a new random value. This value is used as the "sid" parameter in the ID Token and in OIDC Front-/Back-\nchannel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
      }),
    ),
    skip: Type.Boolean({
      description:
        'Skip, if true, implies that the client has requested the same scopes from the same user previously.\nIf true, you can skip asking the user to grant the requested scopes, and simply forward the user to the redirect URL.\n\nThis feature allows you to update / set session information.',
    }),
    subject: Type.String({
      description:
        'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope\nrequested by the OAuth 2.0 client. If this value is set and `skip` is true, you MUST include this subject type\nwhen accepting the login request, or the request will fail.',
    }),
  },
  { ref: 'oAuth2LoginRequest' },
)

export type OAuth2LoginRequest = Static<typeof OAuth2LoginRequestSchema>

export const OAuth2LogoutRequestSchema = Type.Object(
  {
    challenge: Type.Optional(
      Type.String({ description: 'Challenge is used to retrieve/accept/deny the logout request.' }),
    ),
    client: Type.Optional(OAuth2ClientSchema),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    request_url: Type.Optional(
      Type.String({ description: 'RequestURL is the original Logout URL requested.' }),
    ),
    requested_at: Type.Optional(Type.String({ format: 'date-time' })),
    rp_initiated: Type.Optional(
      Type.Boolean({
        description:
          'RPInitiated is set to true if the request was initiated by a Relying Party (RP), also known as an OAuth 2.0 Client.',
      }),
    ),
    sid: Type.Optional(
      Type.String({
        description: 'SessionID is the login session ID that was requested to log out.',
      }),
    ),
    subject: Type.Optional(
      Type.String({ description: 'Subject is the user for whom the logout was requested.' }),
    ),
  },
  { ref: 'oAuth2LogoutRequest' },
)

export type OAuth2LogoutRequest = Static<typeof OAuth2LogoutRequestSchema>

export const OAuth2RedirectToSchema = Type.Object(
  {
    redirect_to: Type.String({
      description:
        "RedirectURL is the URL which you should redirect the user's browser to once the authentication process is completed.",
    }),
  },
  {
    ref: 'oAuth2RedirectTo',
    description: 'Contains a redirect URL used to complete a login, consent, or logout request.',
  },
)

export type OAuth2RedirectTo = Static<typeof OAuth2RedirectToSchema>

export const OAuth2TokenExchangeSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({ description: 'The access token issued by the authorization server.' }),
    ),
    expires_in: Type.Optional(
      Type.Integer({
        description:
          'The lifetime in seconds of the access token. For\nexample, the value "3600" denotes that the access token will\nexpire in one hour from the time the response was generated.',
      }),
    ),
    id_token: Type.Optional(
      Type.String({ description: 'To retrieve a refresh token request the id_token scope.' }),
    ),
    refresh_token: Type.Optional(
      Type.String({
        description:
          'The refresh token, which can be used to obtain new\naccess tokens. To retrieve it add the scope "offline" to your access token request.',
      }),
    ),
    scope: Type.Optional(Type.String({ description: 'The scope of the access token' })),
    token_type: Type.Optional(Type.String({ description: 'The type of the token issued' })),
  },
  { ref: 'oAuth2TokenExchange', description: 'OAuth2 Token Exchange Result' },
)

export type OAuth2TokenExchange = Static<typeof OAuth2TokenExchangeSchema>

export const OidcConfigurationSchema = Type.Object(
  {
    authorization_endpoint: Type.String({
      description: 'OAuth 2.0 Authorization Endpoint URL',
      examples: ['https://playground.ory.sh/ory-hydra/public/oauth2/auth'],
    }),
    backchannel_logout_session_supported: Type.Optional(
      Type.Boolean({
        description:
          'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the OP can pass a sid (session ID) Claim in the Logout Token to identify the RP\nsession with the OP. If supported, the sid Claim is also included in ID Tokens issued by the OP',
      }),
    ),
    backchannel_logout_supported: Type.Optional(
      Type.Boolean({
        description:
          'OpenID Connect Back-Channel Logout Supported\n\nBoolean value specifying whether the OP supports back-channel logout, with true indicating support.',
      }),
    ),
    claims_parameter_supported: Type.Optional(
      Type.Boolean({
        description:
          'OpenID Connect Claims Parameter Parameter Supported\n\nBoolean value specifying whether the OP supports use of the claims parameter, with true indicating support.',
      }),
    ),
    claims_supported: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OpenID Connect Supported Claims\n\nJSON array containing a list of the Claim Names of the Claims that the OpenID Provider MAY be able to supply\nvalues for. Note that for privacy or other reasons, this might not be an exhaustive list.',
      }),
    ),
    code_challenge_methods_supported: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OAuth 2.0 PKCE Supported Code Challenge Methods\n\nJSON array containing a list of Proof Key for Code Exchange (PKCE) [RFC7636] code challenge methods supported\nby this authorization server.',
      }),
    ),
    credentials_endpoint_draft_00: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Verifiable Credentials Endpoint\n\nContains the URL of the Verifiable Credentials Endpoint.',
      }),
    ),
    credentials_supported_draft_00: Type.Optional(
      Type.Array(CredentialSupportedDraft00Schema, {
        description:
          'OpenID Connect Verifiable Credentials Supported\n\nJSON array containing a list of the Verifiable Credentials supported by this authorization server.',
      }),
    ),
    device_authorization_endpoint: Type.String({
      description: 'OAuth 2.0 Device Authorization Endpoint URL',
      examples: ['https://playground.ory.sh/ory-hydra/public/oauth2/device/oauth'],
    }),
    end_session_endpoint: Type.Optional(
      Type.String({
        description:
          'OpenID Connect End-Session Endpoint\n\nURL at the OP to which an RP can perform a redirect to request that the End-User be logged out at the OP.',
      }),
    ),
    frontchannel_logout_session_supported: Type.Optional(
      Type.Boolean({
        description:
          'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the OP can pass iss (issuer) and sid (session ID) query parameters to identify\nthe RP session with the OP when the frontchannel_logout_uri is used. If supported, the sid Claim is also\nincluded in ID Tokens issued by the OP.',
      }),
    ),
    frontchannel_logout_supported: Type.Optional(
      Type.Boolean({
        description:
          'OpenID Connect Front-Channel Logout Supported\n\nBoolean value specifying whether the OP supports HTTP-based logout, with true indicating support.',
      }),
    ),
    grant_types_supported: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OAuth 2.0 Supported Grant Types\n\nJSON array containing a list of the OAuth 2.0 Grant Type values that this OP supports.',
      }),
    ),
    id_token_signed_response_alg: Type.Array(Type.String(), {
      description:
        'OpenID Connect Default ID Token Signing Algorithms\n\nAlgorithm used to sign OpenID Connect ID Tokens.',
    }),
    id_token_signing_alg_values_supported: Type.Array(Type.String(), {
      description:
        'OpenID Connect Supported ID Token Signing Algorithms\n\nJSON array containing a list of the JWS signing algorithms (alg values) supported by the OP for the ID Token\nto encode the Claims in a JWT.',
    }),
    issuer: Type.String({
      description:
        'OpenID Connect Issuer URL\n\nAn URL using the https scheme with no query or fragment component that the OP asserts as its IssuerURL Identifier.\nIf IssuerURL discovery is supported , this value MUST be identical to the issuer value returned\nby WebFinger. This also MUST be identical to the iss Claim value in ID Tokens issued from this IssuerURL.',
      examples: ['https://playground.ory.sh/ory-hydra/public/'],
    }),
    jwks_uri: Type.String({
      description:
        "OpenID Connect Well-Known JSON Web Keys URL\n\nURL of the OP's JSON Web Key Set [JWK] document. This contains the signing key(s) the RP uses to validate\nsignatures from the OP. The JWK Set MAY also contain the Server's encryption key(s), which are used by RPs\nto encrypt requests to the Server. When both signing and encryption keys are made available, a use (Key Use)\nparameter value is REQUIRED for all keys in the referenced JWK Set to indicate each key's intended usage.\nAlthough some algorithms allow the same key to be used for both signatures and encryption, doing so is\nNOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used to provide X.509 representations of\nkeys provided. When used, the bare key values MUST still be present and MUST match those in the certificate.",
      examples: ['https://{slug}.projects.oryapis.com/.well-known/jwks.json'],
    }),
    registration_endpoint: Type.Optional(
      Type.String({
        description: 'OpenID Connect Dynamic Client Registration Endpoint URL',
        examples: ['https://playground.ory.sh/ory-hydra/admin/client'],
      }),
    ),
    request_object_signing_alg_values_supported: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OpenID Connect Supported Request Object Signing Algorithms\n\nJSON array containing a list of the JWS signing algorithms (alg values) supported by the OP for Request Objects,\nwhich are described in Section 6.1 of OpenID Connect Core 1.0 [OpenID.Core]. These algorithms are used both when\nthe Request Object is passed by value (using the request parameter) and when it is passed by reference\n(using the request_uri parameter).',
      }),
    ),
    request_parameter_supported: Type.Optional(
      Type.Boolean({
        description:
          'OpenID Connect Request Parameter Supported\n\nBoolean value specifying whether the OP supports use of the request parameter, with true indicating support.',
      }),
    ),
    request_uri_parameter_supported: Type.Optional(
      Type.Boolean({
        description:
          'OpenID Connect Request URI Parameter Supported\n\nBoolean value specifying whether the OP supports use of the request_uri parameter, with true indicating support.',
      }),
    ),
    require_request_uri_registration: Type.Optional(
      Type.Boolean({
        description:
          'OpenID Connect Requires Request URI Registration\n\nBoolean value specifying whether the OP requires any request_uri values used to be pre-registered\nusing the request_uris registration parameter.',
      }),
    ),
    response_modes_supported: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OAuth 2.0 Supported Response Modes\n\nJSON array containing a list of the OAuth 2.0 response_mode values that this OP supports.',
      }),
    ),
    response_types_supported: Type.Array(Type.String(), {
      description:
        'OAuth 2.0 Supported Response Types\n\nJSON array containing a list of the OAuth 2.0 response_type values that this OP supports. Dynamic OpenID\nProviders MUST support the code, id_token, and the token id_token Response Type values.',
    }),
    revocation_endpoint: Type.Optional(
      Type.String({
        description:
          "OAuth 2.0 Token Revocation URL\n\nURL of the authorization server's OAuth 2.0 revocation endpoint.",
      }),
    ),
    scopes_supported: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OAuth 2.0 Supported Scope Values\n\nJSON array containing a list of the OAuth 2.0 [RFC6749] scope values that this server supports. The server MUST\nsupport the openid scope value. Servers MAY choose not to advertise some supported scope values even when this parameter is used',
      }),
    ),
    subject_types_supported: Type.Array(Type.String(), {
      description:
        'OpenID Connect Supported Subject Types\n\nJSON array containing a list of the Subject Identifier types that this OP supports. Valid types include\npairwise and public.',
    }),
    token_endpoint: Type.String({
      description: 'OAuth 2.0 Token Endpoint URL',
      examples: ['https://playground.ory.sh/ory-hydra/public/oauth2/token'],
    }),
    token_endpoint_auth_methods_supported: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OAuth 2.0 Supported Client Authentication Methods\n\nJSON array containing a list of Client Authentication methods supported by this Token Endpoint. The options are\nclient_secret_post, client_secret_basic, client_secret_jwt, and private_key_jwt, as described in Section 9 of OpenID Connect Core 1.0',
      }),
    ),
    userinfo_endpoint: Type.Optional(
      Type.String({
        description: "OpenID Connect Userinfo URL\n\nURL of the OP's UserInfo Endpoint.",
      }),
    ),
    userinfo_signed_response_alg: Type.Array(Type.String(), {
      description:
        'OpenID Connect User Userinfo Signing Algorithm\n\nAlgorithm used to sign OpenID Connect Userinfo Responses.',
    }),
    userinfo_signing_alg_values_supported: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'OpenID Connect Supported Userinfo Signing Algorithm\n\nJSON array containing a list of the JWS [JWS] signing algorithms (alg values) [JWA] supported by the UserInfo Endpoint to encode the Claims in a JWT [JWT].',
      }),
    ),
  },
  {
    ref: 'oidcConfiguration',
    description:
      'Includes links to several endpoints (for example `/oauth2/token`) and exposes information on supported signature algorithms\namong others.',
  },
)

export type OidcConfiguration = Static<typeof OidcConfigurationSchema>

export const OidcUserInfoSchema = Type.Object(
  {
    birthdate: Type.Optional(
      Type.String({
        description:
          "End-User's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format. The year MAY be 0000, indicating that it is omitted. To represent only the year, YYYY format is allowed. Note that depending on the underlying platform's date related function, providing just year can result in varying month and day, so the implementers need to take this factor into account to correctly process the dates.",
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          "End-User's preferred e-mail address. Its value MUST conform to the RFC 5322 [RFC5322] addr-spec syntax. The RP MUST NOT rely upon this value being unique, as discussed in Section 5.7.",
      }),
    ),
    email_verified: Type.Optional(
      Type.Boolean({
        description:
          "True if the End-User's e-mail address has been verified; otherwise false. When this Claim Value is true, this means that the OP took affirmative steps to ensure that this e-mail address was controlled by the End-User at the time the verification was performed. The means by which an e-mail address is verified is context-specific, and dependent upon the trust framework or contractual agreements within which the parties are operating.",
      }),
    ),
    family_name: Type.Optional(
      Type.String({
        description:
          'Surname(s) or last name(s) of the End-User. Note that in some cultures, people can have multiple family names or no family name; all can be present, with the names being separated by space characters.',
      }),
    ),
    gender: Type.Optional(
      Type.String({
        description:
          "End-User's gender. Values defined by this specification are female and male. Other values MAY be used when neither of the defined values are applicable.",
      }),
    ),
    given_name: Type.Optional(
      Type.String({
        description:
          'Given name(s) or first name(s) of the End-User. Note that in some cultures, people can have multiple given names; all can be present, with the names being separated by space characters.',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          "End-User's locale, represented as a BCP47 [RFC5646] language tag. This is typically an ISO 639-1 Alpha-2 [ISO639‑1] language code in lowercase and an ISO 3166-1 Alpha-2 [ISO3166‑1] country code in uppercase, separated by a dash. For example, en-US or fr-CA. As a compatibility note, some implementations have used an underscore as the separator rather than a dash, for example, en_US; Relying Parties MAY choose to accept this locale syntax as well.",
      }),
    ),
    middle_name: Type.Optional(
      Type.String({
        description:
          'Middle name(s) of the End-User. Note that in some cultures, people can have multiple middle names; all can be present, with the names being separated by space characters. Also note that in some cultures, middle names are not used.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "End-User's full name in displayable form including all name parts, possibly including titles and suffixes, ordered according to the End-User's locale and preferences.",
      }),
    ),
    nickname: Type.Optional(
      Type.String({
        description:
          'Casual name of the End-User that may or may not be the same as the given_name. For instance, a nickname value of Mike might be returned alongside a given_name value of Michael.',
      }),
    ),
    phone_number: Type.Optional(
      Type.String({
        description:
          "End-User's preferred telephone number. E.164 [E.164] is RECOMMENDED as the format of this Claim, for example, +1 (425) 555-1212 or +56 (2) 687 2400. If the phone number contains an extension, it is RECOMMENDED that the extension be represented using the RFC 3966 [RFC3966] extension syntax, for example, +1 (604) 555-1234;ext=5678.",
      }),
    ),
    phone_number_verified: Type.Optional(
      Type.Boolean({
        description:
          "True if the End-User's phone number has been verified; otherwise false. When this Claim Value is true, this means that the OP took affirmative steps to ensure that this phone number was controlled by the End-User at the time the verification was performed. The means by which a phone number is verified is context-specific, and dependent upon the trust framework or contractual agreements within which the parties are operating. When true, the phone_number Claim MUST be in E.164 format and any extensions MUST be represented in RFC 3966 format.",
      }),
    ),
    picture: Type.Optional(
      Type.String({
        description:
          "URL of the End-User's profile picture. This URL MUST refer to an image file (for example, a PNG, JPEG, or GIF image file), rather than to a Web page containing an image. Note that this URL SHOULD specifically reference a profile photo of the End-User suitable for displaying when describing the End-User, rather than an arbitrary photo taken by the End-User.",
      }),
    ),
    preferred_username: Type.Optional(
      Type.String({
        description:
          'Non-unique shorthand name by which the End-User wishes to be referred to at the RP, such as janedoe or j.doe. This value MAY be any valid JSON string including special characters such as @, /, or whitespace.',
      }),
    ),
    profile: Type.Optional(
      Type.String({
        description:
          "URL of the End-User's profile page. The contents of this Web page SHOULD be about the End-User.",
      }),
    ),
    sub: Type.Optional(
      Type.String({ description: 'Subject - Identifier for the End-User at the IssuerURL.' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description:
          "Time the End-User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
      }),
    ),
    website: Type.Optional(
      Type.String({
        description:
          "URL of the End-User's Web page or blog. This Web page SHOULD contain information published by the End-User or an organization that the End-User is affiliated with.",
      }),
    ),
    zoneinfo: Type.Optional(
      Type.String({
        description:
          "String from zoneinfo [zoneinfo] time zone database representing the End-User's time zone. For example, Europe/Paris or America/Los_Angeles.",
      }),
    ),
  },
  { ref: 'oidcUserInfo', description: 'OpenID Connect Userinfo' },
)

export type OidcUserInfo = Static<typeof OidcUserInfoSchema>

export const RejectOAuth2RequestSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description:
          'The error should follow the OAuth2 error format (e.g. `invalid_request`, `login_required`).\n\nDefaults to `request_denied`.',
      }),
    ),
    error_debug: Type.Optional(
      Type.String({
        description:
          'Debug contains information to help resolve the problem as a developer. Usually not exposed\nto the public but only in the server logs.',
      }),
    ),
    error_description: Type.Optional(
      Type.String({ description: 'Description of the error in a human readable format.' }),
    ),
    error_hint: Type.Optional(Type.String({ description: 'Hint to help resolve the error.' })),
    status_code: Type.Optional(
      Type.Integer({
        description:
          'Represents the HTTP status code of the error (e.g. 401 or 403)\n\nDefaults to 400',
      }),
    ),
  },
  { ref: 'rejectOAuth2Request' },
)

export type RejectOAuth2Request = Static<typeof RejectOAuth2RequestSchema>

export const TokenPaginationSchema = Type.Object(
  {
    page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'Items per page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
        default: 250,
      }),
    ),
    page_token: Type.Optional(
      Type.String({
        description:
          'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      }),
    ),
  },
  { ref: 'tokenPagination' },
)

export type TokenPagination = Static<typeof TokenPaginationSchema>

export const TokenPaginationHeadersSchema = Type.Object(
  {
    link: Type.Optional(
      Type.String({
        description:
          'The link header contains pagination links.\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).\n\nin: header',
      }),
    ),
    'x-total-count': Type.Optional(
      Type.String({ description: 'The total number of clients.\n\nin: header' }),
    ),
  },
  { ref: 'tokenPaginationHeaders' },
)

export type TokenPaginationHeaders = Static<typeof TokenPaginationHeadersSchema>

export const TokenPaginationRequestParametersSchema = Type.Object(
  {
    page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 500,
        description:
          'Items per Page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
        default: 250,
      }),
    ),
    page_token: Type.Optional(
      Type.String({
        description:
          'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      }),
    ),
  },
  {
    ref: 'tokenPaginationRequestParameters',
    description:
      'The `Link` HTTP header contains multiple links (`first`, `next`, `last`, `previous`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/clients?page_size={limit}&page_token={offset}>; rel="{page}"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  },
)

export type TokenPaginationRequestParameters = Static<typeof TokenPaginationRequestParametersSchema>

export const TokenPaginationResponseHeadersSchema = Type.Object(
  {
    link: Type.Optional(
      Type.String({
        description:
          'The Link HTTP Header\n\nThe `Link` header contains a comma-delimited list of links to the following pages:\n\nfirst: The first page of results.\nnext: The next page of results.\nprev: The previous page of results.\nlast: The last page of results.\n\nPages are omitted if they do not exist. For example, if there is no next page, the `next` link is omitted. Examples:\n\n</clients?page_size=5&page_token=0>; rel="first",</clients?page_size=5&page_token=15>; rel="next",</clients?page_size=5&page_token=5>; rel="prev",</clients?page_size=5&page_token=20>; rel="last"',
      }),
    ),
    'x-total-count': Type.Optional(
      Type.Integer({
        description:
          'The X-Total-Count HTTP Header\n\nThe `X-Total-Count` header contains the total number of items in the collection.',
      }),
    ),
  },
  {
    ref: 'tokenPaginationResponseHeaders',
    description:
      'The `Link` HTTP header contains multiple links (`first`, `next`, `last`, `previous`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/clients?page_size={limit}&page_token={offset}>; rel="{page}"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  },
)

export type TokenPaginationResponseHeaders = Static<typeof TokenPaginationResponseHeadersSchema>

export const TrustOAuth2JwtGrantIssuerSchema = Type.Object(
  {
    allow_any_subject: Type.Optional(
      Type.Boolean({
        description:
          'The "allow_any_subject" indicates that the issuer is allowed to have any principal as the subject of the JWT.',
      }),
    ),
    expires_at: Type.String({
      format: 'date-time',
      description:
        'The "expires_at" indicates, when grant will expire, so we will reject assertion from "issuer" targeting "subject".',
    }),
    issuer: Type.String({
      description:
        'The "issuer" identifies the principal that issued the JWT assertion (same as "iss" claim in JWT).',
      examples: ['https://jwt-idp.example.com'],
    }),
    jwk: JsonWebKeySchema,
    scope: Type.Array(Type.String(), {
      description:
        'The "scope" contains list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749])',
      examples: [['openid', 'offline']],
    }),
    subject: Type.Optional(
      Type.String({
        description: 'The "subject" identifies the principal that is the subject of the JWT.',
        examples: ['mike@example.com'],
      }),
    ),
  },
  {
    ref: 'trustOAuth2JwtGrantIssuer',
    description: 'Trust OAuth2 JWT Bearer Grant Type Issuer Request Body',
  },
)

export type TrustOAuth2JwtGrantIssuer = Static<typeof TrustOAuth2JwtGrantIssuerSchema>

export const TrustedOAuth2JwtGrantJsonWebKeySchema = Type.Object(
  {
    kid: Type.Optional(
      Type.String({
        description: 'The "key_id" is key unique identifier (same as kid header in jws/jwt).',
        examples: ['123e4567-e89b-12d3-a456-426655440000'],
      }),
    ),
    set: Type.Optional(
      Type.String({
        description:
          'The "set" is basically a name for a group(set) of keys. Will be the same as "issuer" in grant.',
        examples: ['https://jwt-idp.example.com'],
      }),
    ),
  },
  {
    ref: 'trustedOAuth2JwtGrantJsonWebKey',
    description: 'OAuth2 JWT Bearer Grant Type Issuer Trusted JSON Web Key',
  },
)

export type TrustedOAuth2JwtGrantJsonWebKey = Static<typeof TrustedOAuth2JwtGrantJsonWebKeySchema>

export const TrustedOAuth2JwtGrantIssuerSchema = Type.Object(
  {
    allow_any_subject: Type.Optional(
      Type.Boolean({
        description:
          'The "allow_any_subject" indicates that the issuer is allowed to have any principal as the subject of the JWT.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The "created_at" indicates, when grant was created.',
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The "expires_at" indicates, when grant will expire, so we will reject assertion from "issuer" targeting "subject".',
      }),
    ),
    id: Type.Optional(Type.String({ examples: ['9edc811f-4e28-453c-9b46-4de65f00217f'] })),
    issuer: Type.Optional(
      Type.String({
        description:
          'The "issuer" identifies the principal that issued the JWT assertion (same as "iss" claim in JWT).',
        examples: ['https://jwt-idp.example.com'],
      }),
    ),
    public_key: Type.Optional(TrustedOAuth2JwtGrantJsonWebKeySchema),
    scope: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The "scope" contains list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749])',
        examples: [['openid', 'offline']],
      }),
    ),
    subject: Type.Optional(
      Type.String({
        description: 'The "subject" identifies the principal that is the subject of the JWT.',
        examples: ['mike@example.com'],
      }),
    ),
  },
  {
    ref: 'trustedOAuth2JwtGrantIssuer',
    description: 'OAuth2 JWT Bearer Grant Type Issuer Trust Relationship',
  },
)

export type TrustedOAuth2JwtGrantIssuer = Static<typeof TrustedOAuth2JwtGrantIssuerSchema>

export const TrustedOAuth2JwtGrantIssuersSchema = Type.Array(TrustedOAuth2JwtGrantIssuerSchema, {
  ref: 'trustedOAuth2JwtGrantIssuers',
  description: 'OAuth2 JWT Bearer Grant Type Issuer Trust Relationships',
})

export type TrustedOAuth2JwtGrantIssuers = Static<typeof TrustedOAuth2JwtGrantIssuersSchema>

export const UnexpectedErrorSchema = Type.String({ ref: 'unexpectedError' })

export type UnexpectedError = Static<typeof UnexpectedErrorSchema>

export const VerifiableCredentialPrimingResponseSchema = Type.Object(
  {
    c_nonce: Type.Optional(Type.String()),
    c_nonce_expires_in: Type.Optional(Type.Integer()),
    error: Type.Optional(Type.String()),
    error_debug: Type.Optional(Type.String()),
    error_description: Type.Optional(Type.String()),
    error_hint: Type.Optional(Type.String()),
    format: Type.Optional(Type.String()),
    status_code: Type.Optional(Type.Integer()),
  },
  { ref: 'verifiableCredentialPrimingResponse' },
)

export type VerifiableCredentialPrimingResponse = Static<
  typeof VerifiableCredentialPrimingResponseSchema
>

export const VerifiableCredentialResponseSchema = Type.Object(
  { credential_draft_00: Type.Optional(Type.String()), format: Type.Optional(Type.String()) },
  { ref: 'verifiableCredentialResponse' },
)

export type VerifiableCredentialResponse = Static<typeof VerifiableCredentialResponseSchema>

export const VerifyUserCodeRequestSchema = Type.Object(
  {
    client: Type.Optional(OAuth2ClientSchema),
    device_code_request_id: Type.Optional(Type.String()),
    request_url: Type.Optional(
      Type.String({
        description: 'RequestURL is the original Device Authorization URL requested.',
      }),
    ),
    requested_access_token_audience: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
      }),
    ),
    requested_scope: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
      }),
    ),
  },
  { ref: 'verifyUserCodeRequest' },
)

export type VerifyUserCodeRequest = Static<typeof VerifyUserCodeRequestSchema>

export const VersionSchema = Type.Object(
  { version: Type.Optional(Type.String({ description: "Version is the service's version." })) },
  { ref: 'version' },
)

export type Version = Static<typeof VersionSchema>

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) } },
  description: 'Bad Request Error Response',
}
export const ErrorOAuth2DefaultResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) } },
  description: 'Default Error Response',
}
export const ErrorOAuth2NotFoundResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorOAuth2Schema)) } },
  description: 'Not Found Error Response',
}
export const ListOAuth2ClientsResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(OAuth2ClientSchema))) },
  },
  description: 'Paginated OAuth2 Client List Response',
}
