import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const VerifiableCredentialProofSchema = v.partial(
  v.object({ jwt: v.string(), proof_type: v.string() }),
)

export type VerifiableCredentialProof = v.InferOutput<typeof VerifiableCredentialProofSchema>

export const CreateVerifiableCredentialRequestBodySchema = v.partial(
  v.object({
    format: v.string(),
    proof: VerifiableCredentialProofSchema,
    types: v.array(v.string()),
  }),
)

export type CreateVerifiableCredentialRequestBody = v.InferOutput<
  typeof CreateVerifiableCredentialRequestBodySchema
>

export const DefaultErrorSchema = v.pipe(
  v.any(),
  v.description(
    'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
  ),
)

export type DefaultError = v.InferOutput<typeof DefaultErrorSchema>

export const NullDurationSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)),
  v.description('Specify a time duration in milliseconds, seconds, minutes, hours.'),
)

export type NullDuration = v.InferOutput<typeof NullDurationSchema>

export const JsonWebKeySchema = v.object({
  alg: v.pipe(
    v.string(),
    v.description(
      'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
    ),
    v.metadata({ examples: ['RS256'] }),
  ),
  crv: v.optional(v.pipe(v.string(), v.metadata({ examples: ['P-256'] }))),
  d: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'T_N8I-6He3M8a7X1vWt6TGIx4xB_GP3Mb4SsZSA4v-orvJzzRiQhLlRR81naWYxfQAYt5isDI6_C2L9bdWo4FFPjGQFvNoRX-_sBJyBI_rl-TBgsZYoUlAj3J92WmY2inbA-PwyJfsaIIDceYBC-eX-xiCu6qMqkZi3MwQAFL6bMdPEM0z4JBcwFT3VdiWAIRUuACWQwrXMq672x7fMuaIaHi7XDGgt1ith23CLfaREmJku9PQcchbt_uEY-hqrFY6ntTtS4paWWQj86xLL94S-Tf6v6xkL918PfLSOTq6XCzxvlFwzBJqApnAhbwqLjpPhgUG04EDRrqrSBc5Y1BLevn6Ip5h1AhessBp3wLkQgz_roeckt-ybvzKTjESMuagnpqLvOT7Y9veIug2MwPJZI2VjczRc1vzMs25XrFQ8DpUy-bNdp89TmvAXwctUMiJdgHloJw23Cv03gIUAkDnsTqZmkpbIf-crpgNKFmQP_EDKoe8p_PXZZgfbRri3NoEVGP7Mk6yEu8LjJhClhZaBNjuWw2-KlBfOA3g79mhfBnkInee5KO9mGR50qPk1V-MorUYNTFMZIm0kFE6eYVWFBwJHLKYhHU34DoiK1VP-svZpC2uAMFNA_UJEwM9CQ2b8qe4-5e9aywMvwcuArRkAB5mBIfOaOJao3mfukKAE',
        ],
      }),
    ),
  ),
  dp: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'G4sPXkc6Ya9y8oJW9_ILj4xuppu0lzi_H7VTkS8xj5SdX3coE0oimYwxIi2emTAue0UOa5dpgFGyBJ4c8tQ2VF402XRugKDTP8akYhFo5tAA77Qe_NmtuYZc3C3m3I24G2GvR5sSDxUyAN2zq8Lfn9EUms6rY3Ob8YeiKkTiBj0',
        ],
      }),
    ),
  ),
  dq: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          's9lAH9fggBsoFR8Oac2R_E2gw282rT2kGOAhvIllETE1efrA6huUUvMfBcMpn8lqeW6vzznYY5SSQF7pMdC_agI3nG8Ibp1BUb0JUiraRNqUfLhcQb_d9GF4Dh7e74WbRsobRonujTYN1xCaP6TO61jvWrX-L18txXw494Q_cgk',
        ],
      }),
    ),
  ),
  e: v.optional(v.pipe(v.string(), v.metadata({ examples: ['AQAB'] }))),
  k: v.optional(v.pipe(v.string(), v.metadata({ examples: ['GawgguFyGrWKav7AX4VKUg'] }))),
  kid: v.pipe(
    v.string(),
    v.description(
      'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
    ),
    v.metadata({ examples: ['1603dfe0af8f4596'] }),
  ),
  kty: v.pipe(
    v.string(),
    v.description(
      'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
    ),
    v.metadata({ examples: ['RSA'] }),
  ),
  n: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'vTqrxUyQPl_20aqf5kXHwDZrel-KovIp8s7ewJod2EXHl8tWlRB3_Rem34KwBfqlKQGp1nqah-51H4Jzruqe0cFP58hPEIt6WqrvnmJCXxnNuIB53iX_uUUXXHDHBeaPCSRoNJzNysjoJ30TIUsKBiirhBa7f235PXbKiHducLevV6PcKxJ5cY8zO286qJLBWSPm-OIevwqsIsSIH44Qtm9sioFikhkbLwoqwWORGAY0nl6XvVOlhADdLjBSqSAeT1FPuCDCnXwzCDR8N9IFB_IjdStFkC-rVt2K5BYfPd0c3yFp_vHR15eRd0zJ8XQ7woBC8Vnsac6Et1pKS59pX6256DPWu8UDdEOolKAPgcd_g2NpA76cAaF_jcT80j9KrEzw8Tv0nJBGesuCjPNjGs_KzdkWTUXt23Hn9QJsdc1MZuaW0iqXBepHYfYoqNelzVte117t4BwVp0kUM6we0IqyXClaZgOI8S-WDBw2_Ovdm8e5NmhYAblEVoygcX8Y46oH6bKiaCQfKCFDMcRgChme7AoE1yZZYsPbaG_3IjPrC4LBMHQw8rM9dWjJ8ImjicvZ1pAm0dx-KHCP3y5PVKrxBDf1zSOsBRkOSjB8TPODnJMz6-jd5hTtZxpZPwPoIdCanTZ3ZD6uRBpTmDwtpRGm63UQs1m5FWPwb0T2IF0',
        ],
      }),
    ),
  ),
  p: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          '6NbkXwDWUhi-eR55Cgbf27FkQDDWIamOaDr0rj1q0f1fFEz1W5A_09YvG09Fiv1AO2-D8Rl8gS1Vkz2i0zCSqnyy8A025XOcRviOMK7nIxE4OH_PEsko8dtIrb3TmE2hUXvCkmzw9EsTF1LQBOGC6iusLTXepIC1x9ukCKFZQvdgtEObQ5kzd9Nhq-cdqmSeMVLoxPLd1blviVT9Vm8-y12CtYpeJHOaIDtVPLlBhJiBoPKWg3vxSm4XxIliNOefqegIlsmTIa3MpS6WWlCK3yHhat0Q-rRxDxdyiVdG_wzJvp0Iw_2wms7pe-PgNPYvUWH9JphWP5K38YqEBiJFXQ',
        ],
      }),
    ),
  ),
  q: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          '0A1FmpOWR91_RAWpqreWSavNaZb9nXeKiBo0DQGBz32DbqKqQ8S4aBJmbRhJcctjCLjain-ivut477tAUMmzJwVJDDq2MZFwC9Q-4VYZmFU4HJityQuSzHYe64RjN-E_NQ02TWhG3QGW6roq6c57c99rrUsETwJJiwS8M5p15Miuz53DaOjv-uqqFAFfywN5WkxHbraBcjHtMiQuyQbQqkCFh-oanHkwYNeytsNhTu2mQmwR5DR2roZ2nPiFjC6nsdk-A7E3S3wMzYYFw7jvbWWoYWo9vB40_MY2Y0FYQSqcDzcBIcq_0tnnasf3VW4Fdx6m80RzOb2Fsnln7vKXAQ',
        ],
      }),
    ),
  ),
  qi: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'GyM_p6JrXySiz1toFgKbWV-JdI3jQ4ypu9rbMWx3rQJBfmt0FoYzgUIZEVFEcOqwemRN81zoDAaa-Bk0KWNGDjJHZDdDmFhW3AN7lI-puxk_mHZGJ11rxyR8O55XLSe3SPmRfKwZI6yU24ZxvQKFYItdldUKGzO6Ia6zTKhAVRU',
        ],
      }),
    ),
  ),
  use: v.pipe(
    v.string(),
    v.description(
      'Use ("public key use") identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
    ),
    v.metadata({ examples: ['sig'] }),
  ),
  x: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['f83OJ3D2xF1Bg8vub9tLe1gHMzV76e8Tus9uPHvRVEU'] })),
  ),
  x5c: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
      ),
    ),
  ),
  y: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['x_FEzRu9m36HLN_tue659LNpXW6pCyStikYjKIWI5a0'] })),
  ),
})

export type JsonWebKey = v.InferOutput<typeof JsonWebKeySchema>

export const JsonWebKeySetSchema = v.pipe(
  v.partial(
    v.object({
      keys: v.pipe(
        v.array(JsonWebKeySchema),
        v.description(
          'List of JSON Web Keys\n\nThe value of the "keys" parameter is an array of JSON Web Key (JWK)\nvalues. By default, the order of the JWK values within the array does\nnot imply an order of preference among them, although applications\nof JWK Sets can choose to assign a meaning to the order for their\npurposes, if desired.',
        ),
      ),
    }),
  ),
  v.description('JSON Web Key Set'),
)

export type JsonWebKeySet = v.InferOutput<typeof JsonWebKeySetSchema>

export const JSONRawMessageSchema = v.any()

export type JSONRawMessage = v.InferOutput<typeof JSONRawMessageSchema>

export const OAuth2ClientSchema = v.pipe(
  v.object({
    access_token_strategy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OAuth 2.0 Access Token Strategy\n\nAccessTokenStrategy is the strategy used to generate access tokens.\nValid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.com/docs/oauth2-oidc/jwt-access-token\nSetting the strategy here overrides the global setting in `strategies.access_token`.',
        ),
      ),
    ),
    allowed_cors_origins: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "OAuth 2.0 Client Allowed CORS Origins\n\nOne or more URLs (scheme://host[:port]) which are allowed to make CORS requests\nto the /oauth/token endpoint. If this array is empty, the server's CORS origin configuration (`CORS_ALLOWED_ORIGINS`)\nwill be used instead. If this array is set, the allowed origins are appended to the server's CORS origin configuration.\nBe aware that environment variable `CORS_ENABLED` MUST be set to `true` for this to work.",
        ),
      ),
    ),
    audience: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OAuth 2.0 Client Audience\n\nAn allow-list defining the audiences this client is allowed to request tokens for. An audience limits\nthe applicability of an OAuth 2.0 Access Token to, for example, certain API endpoints. The value is a list\nof URLs. URLs MUST NOT contain whitespaces.',
        ),
        v.metadata({
          examples: ['https://mydomain.com/api/users, https://mydomain.com/api/posts'],
        }),
      ),
    ),
    authorization_code_grant_access_token_lifespan: v.optional(NullDurationSchema),
    authorization_code_grant_id_token_lifespan: v.optional(NullDurationSchema),
    authorization_code_grant_refresh_token_lifespan: v.optional(NullDurationSchema),
    backchannel_logout_session_required: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout\nToken to identify the RP session with the OP when the backchannel_logout_uri is used.\nIf omitted, the default value is false.',
        ),
      ),
    ),
    backchannel_logout_uri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OpenID Connect Back-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
        ),
      ),
    ),
    client_credentials_grant_access_token_lifespan: v.optional(NullDurationSchema),
    client_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OAuth 2.0 Client ID\n\nThe ID is immutable. If no ID is provided, a UUID4 will be generated.',
        ),
      ),
    ),
    client_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OAuth 2.0 Client Name\n\nThe human-readable name of the client to be presented to the\nend-user during authorization.',
        ),
      ),
    ),
    client_secret: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OAuth 2.0 Client Secret\n\nThe secret will be included in the create request as cleartext, and then\nnever again. The secret is kept in hashed format and is not recoverable once lost.',
        ),
      ),
    ),
    client_secret_expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'OAuth 2.0 Client Secret Expires At\n\nThe field is currently not supported and its value is always 0.',
        ),
      ),
    ),
    client_uri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OAuth 2.0 Client URI\n\nClientURI is a URL string of a web page providing information about the client.\nIf present, the server SHOULD display this URL to the end-user in\na clickable fashion.',
        ),
      ),
    ),
    contacts: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OAuth 2.0 Client Contact\n\nAn array of strings representing ways to contact people responsible\nfor this client, typically email addresses.',
        ),
        v.metadata({ examples: ['help@example.org'] }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "OAuth 2.0 Client Creation Date\n\nCreatedAt returns the timestamp of the client's creation.",
        ),
      ),
    ),
    device_authorization_grant_access_token_lifespan: v.optional(NullDurationSchema),
    device_authorization_grant_id_token_lifespan: v.optional(NullDurationSchema),
    device_authorization_grant_refresh_token_lifespan: v.optional(NullDurationSchema),
    frontchannel_logout_session_required: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be\nincluded to identify the RP session with the OP when the frontchannel_logout_uri is used.\nIf omitted, the default value is false.',
        ),
      ),
    ),
    frontchannel_logout_uri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OpenID Connect Front-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query\nparameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the\nrequest and to determine which of the potentially multiple sessions is to be logged out; if either is\nincluded, both MUST be.',
        ),
      ),
    ),
    grant_types: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OAuth 2.0 Client Grant Types\n\nAn array of OAuth 2.0 grant types the client is allowed to use. Can be one\nof:\n\nClient Credentials Grant: `client_credentials`\nAuthorization Code Grant: `authorization_code`\nOpenID Connect Implicit Grant (deprecated!): `implicit`\nRefresh Token Grant: `refresh_token`\nOAuth 2.0 Token Exchange: `urn:ietf:params:oauth:grant-type:jwt-bearer`\nOAuth 2.0 Device Code Grant: `urn:ietf:params:oauth:grant-type:device_code`',
        ),
      ),
    ),
    implicit_grant_access_token_lifespan: v.optional(NullDurationSchema),
    implicit_grant_id_token_lifespan: v.optional(NullDurationSchema),
    jwks: v.optional(JsonWebKeySetSchema),
    jwks_uri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "OAuth 2.0 Client JSON Web Key Set URL\n\nURL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains\nthe signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the\nClient's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing\nand encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced\nJWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both\nsignatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used\nto provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST\nmatch those in the certificate.",
        ),
      ),
    ),
    jwt_bearer_grant_access_token_lifespan: v.optional(NullDurationSchema),
    logo_uri: v.optional(
      v.pipe(
        v.string(),
        v.description("OAuth 2.0 Client Logo URI\n\nA URL string referencing the client's logo."),
      ),
    ),
    metadata: v.optional(JSONRawMessageSchema),
    owner: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OAuth 2.0 Client Owner\n\nOwner is a string identifying the owner of the OAuth 2.0 Client.',
        ),
      ),
    ),
    policy_uri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OAuth 2.0 Client Policy URI\n\nPolicyURI is a URL string that points to a human-readable privacy policy document\nthat describes how the deployment organization collects, uses,\nretains, and discloses personal data.',
        ),
      ),
    ),
    post_logout_redirect_uris: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Allowed Post-Redirect Logout URIs\n\nArray of URLs supplied by the RP to which it MAY request that the End-User's User Agent be redirected using the\npost_logout_redirect_uri parameter after a logout has been performed.",
        ),
      ),
    ),
    redirect_uris: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OAuth 2.0 Client Redirect URIs\n\nRedirectURIs is an array of allowed redirect urls for the client.',
        ),
        v.metadata({ examples: ['http://mydomain/oauth/callback'] }),
      ),
    ),
    refresh_token_grant_access_token_lifespan: v.optional(NullDurationSchema),
    refresh_token_grant_id_token_lifespan: v.optional(NullDurationSchema),
    refresh_token_grant_refresh_token_lifespan: v.optional(NullDurationSchema),
    registration_access_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OpenID Connect Dynamic Client Registration Access Token\n\nRegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client\nusing Dynamic Client Registration.',
        ),
      ),
    ),
    registration_client_uri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OpenID Connect Dynamic Client Registration URL\n\nRegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
        ),
      ),
    ),
    request_object_signing_alg: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OpenID Connect Request Object Signing Algorithm\n\nJWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects\nfrom this Client MUST be rejected, if not signed with this algorithm.',
        ),
      ),
    ),
    request_uris: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OpenID Connect Request URIs\n\nArray of request_uri values that are pre-registered by the RP for use at the OP. Servers MAY cache the\ncontents of the files referenced by these URIs and not retrieve them at the time they are used in a request.\nOPs can require that request_uri values used be pre-registered with the require_request_uri_registration\ndiscovery parameter.',
        ),
      ),
    ),
    response_types: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OAuth 2.0 Client Response Types\n\nAn array of the OAuth 2.0 response type strings that the client can\nuse at the authorization endpoint. Possible values are:\n\n`code` for Authorization Code Grant.\n`token` or `id_token` or `token id_token` for OpenID Connect Implicit Grant (not recommended).\n`code token` or `code id_token` or `code token id_token` for OpenID Connect Hybrid Flow (not recommended).',
        ),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OAuth 2.0 Client Scope\n\nScope is a string containing a space-separated list of scope values (as\ndescribed in Section 3.3 of OAuth 2.0 [RFC6749]) that the client\ncan use when requesting access tokens.',
        ),
        v.metadata({ examples: ['scope1 scope-2 scope.3 scope:4'] }),
      ),
    ),
    sector_identifier_uri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OpenID Connect Sector Identifier URI\n\nURL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a\nfile with a single JSON array of redirect_uri values.',
        ),
      ),
    ),
    skip_consent: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'SkipConsent skips the consent screen for this client. This field can only\nbe set from the admin API.',
        ),
      ),
    ),
    skip_logout_consent: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'SkipLogoutConsent skips the logout consent screen for this client. This field can only\nbe set from the admin API.',
        ),
      ),
    ),
    subject_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OpenID Connect Subject Type\n\nThe `subject_types_supported` Discovery parameter contains a\nlist of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
        ),
      ),
    ),
    token_endpoint_auth_method: v.pipe(
      v.optional(v.string(), 'client_secret_basic'),
      v.description(
        'OAuth 2.0 Token Endpoint Authentication Method\n\nRequested Client Authentication method for the Token Endpoint. The options are:\n\n`client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header.\n`client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body.\n`private_key_jwt`: Use JSON Web Tokens to authenticate the client.\n`none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
      ),
    ),
    token_endpoint_auth_signing_alg: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OAuth 2.0 Token Endpoint Signing Algorithm\n\nRequested Client Authentication signing algorithm for the Token Endpoint.',
        ),
      ),
    ),
    tos_uri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OAuth 2.0 Client Terms of Service URI\n\nA URL string pointing to a human-readable terms of service\ndocument for the client that describes a contractual relationship\nbetween the end-user and the client that the end-user accepts when\nauthorizing the client.',
        ),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'OAuth 2.0 Client Last Update Date\n\nUpdatedAt returns the timestamp of the last update.',
        ),
      ),
    ),
    userinfo_signed_response_alg: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OpenID Connect Request Userinfo Signed Response Algorithm\n\nJWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT\n[JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims\nas a UTF-8 encoded JSON object using the application/json content-type.',
        ),
      ),
    ),
  }),
  v.description(
    'OAuth 2.0 Clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
  ),
)

export type OAuth2Client = v.InferOutput<typeof OAuth2ClientSchema>

export const NullTime2Schema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type NullTime2 = v.InferOutput<typeof NullTime2Schema>

export const DeviceUserAuthRequestSchema = v.object({
  challenge: v.pipe(
    v.string(),
    v.description(
      'ID is the identifier ("device challenge") of the device grant request. It is used to\nidentify the session.',
    ),
  ),
  client: v.optional(OAuth2ClientSchema),
  handled_at: v.optional(NullTime2Schema),
  request_url: v.optional(
    v.pipe(
      v.string(),
      v.description('RequestURL is the original Device Authorization URL requested.'),
    ),
  ),
  requested_access_token_audience: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
      ),
    ),
  ),
  requested_scope: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
      ),
    ),
  ),
})

export type DeviceUserAuthRequest = v.InferOutput<typeof DeviceUserAuthRequestSchema>

export const NullBoolSchema = v.nullable(v.boolean())

export type NullBool = v.InferOutput<typeof NullBoolSchema>

export const NullIntSchema = v.nullable(v.pipe(v.number(), v.integer()))

export type NullInt = v.InferOutput<typeof NullIntSchema>

export const NullStringSchema = v.nullable(v.string())

export type NullString = v.InferOutput<typeof NullStringSchema>

export const NullTimeSchema = v.nullable(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)

export type NullTime = v.InferOutput<typeof NullTimeSchema>

export const NullUUIDSchema = v.nullable(v.string())

export type NullUUID = v.InferOutput<typeof NullUUIDSchema>

export const RFC6749ErrorJsonSchema = v.partial(
  v.object({
    error: v.string(),
    error_debug: v.string(),
    error_description: v.string(),
    error_hint: v.string(),
    status_code: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type RFC6749ErrorJson = v.InferOutput<typeof RFC6749ErrorJsonSchema>

export const TimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const UUIDSchema = v.string()

export type UUID = v.InferOutput<typeof UUIDSchema>

export const AcceptDeviceUserCodeRequestSchema = v.pipe(
  v.partial(v.object({ user_code: v.string() })),
  v.description('Contains information on an device verification'),
)

export type AcceptDeviceUserCodeRequest = v.InferOutput<typeof AcceptDeviceUserCodeRequestSchema>

export const AcceptOAuth2ConsentRequestSessionSchema = v.partial(
  v.object({
    access_token: v.pipe(
      v.any(),
      v.description(
        'AccessToken sets session data for the access and refresh token, as well as any future tokens issued by the\nrefresh grant. Keep in mind that this data will be available to anyone performing OAuth 2.0 Challenge Introspection.\nIf only your services can perform OAuth 2.0 Challenge Introspection, this is usually fine. But if third parties\ncan access that endpoint as well, sensitive data from the session might be exposed to them. Use with care!',
      ),
    ),
    id_token: v.pipe(
      v.any(),
      v.description(
        "IDToken sets session data for the OpenID Connect ID token. Keep in mind that the session'id payloads are readable\nby anyone that has access to the ID Challenge. Use with care!",
      ),
    ),
  }),
)

export type AcceptOAuth2ConsentRequestSession = v.InferOutput<
  typeof AcceptOAuth2ConsentRequestSessionSchema
>

export const AcceptOAuth2ConsentRequestSchema = v.partial(
  v.object({
    context: JSONRawMessageSchema,
    grant_access_token_audience: v.pipe(
      v.array(v.string()),
      v.description(
        'GrantedAudience sets the audience the user authorized the client to use. Should be a subset of `requested_access_token_audience`.',
      ),
    ),
    grant_scope: v.pipe(
      v.array(v.string()),
      v.description(
        'GrantScope sets the scope the user authorized the client to use. Should be a subset of `requested_scope`.',
      ),
    ),
    remember: v.pipe(
      v.boolean(),
      v.description(
        'Remember, if set to true, tells ORY Hydra to remember this consent authorization and reuse it if the same\nclient asks the same user for the same, or a subset of, scope.',
      ),
    ),
    remember_for: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'RememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
      ),
    ),
    session: AcceptOAuth2ConsentRequestSessionSchema,
  }),
)

export type AcceptOAuth2ConsentRequest = v.InferOutput<typeof AcceptOAuth2ConsentRequestSchema>

export const AcceptOAuth2LoginRequestSchema = v.object({
  acr: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'ACR sets the Authentication AuthorizationContext Class Reference value for this authentication session. You can use it\nto express that, for example, a user authenticated using two-factor authentication.',
      ),
    ),
  ),
  amr: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'AMR sets the Authentication Methods References value for this\nauthentication session. You can use it to specify the method a user used to\nauthenticate. For example, if the acr indicates a user used two-factor\nauthentication, the amr can express they used a software-secured key.',
      ),
    ),
  ),
  context: v.optional(JSONRawMessageSchema),
  extend_session_lifespan: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Extend OAuth2 authentication session lifespan\n\nIf set to `true`, the OAuth2 authentication cookie lifespan is extended. This is for example useful if you want the user to be able to use `prompt=none` continuously.\n\nThis value can only be set to `true` if the user has an authentication, which is the case if the `skip` value is `true`.',
      ),
    ),
  ),
  force_subject_identifier: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'ForceSubjectIdentifier forces the "pairwise" user ID of the end-user that authenticated. The "pairwise" user ID refers to the\n(Pairwise Identifier Algorithm)[http://openid.net/specs/openid-connect-core-1_0.html#PairwiseAlg] of the OpenID\nConnect specification. It allows you to set an obfuscated subject ("user") identifier that is unique to the client.\n\nPlease note that this changes the user ID on endpoint /userinfo and sub claim of the ID Token. It does not change the\nsub claim in the OAuth 2.0 Introspection.\n\nPer default, ORY Hydra handles this value with its own algorithm. In case you want to set this yourself\nyou can use this field. Please note that setting this field has no effect if `pairwise` is not configured in\nORY Hydra or the OAuth 2.0 Client does not expect a pairwise identifier (set via `subject_type` key in the client\'s\nconfiguration).\n\nPlease also be aware that ORY Hydra is unable to properly compute this value during authentication. This implies\nthat you have to compute this value on every authentication process (probably depending on the client ID or some\nother unique value).\n\nIf you fail to compute the proper value, then authentication processes which have id_token_hint set might fail.',
      ),
    ),
  ),
  identity_provider_session_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'IdentityProviderSessionID is the session ID of the end-user that authenticated.\nIf specified, we will use this value to propagate the logout.',
      ),
    ),
  ),
  remember: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Remember, if set to true, tells Ory Hydra to remember this user by telling the user agent (browser) to store\na cookie with authentication data. If the same user performs another OAuth 2.0 Authorization Request, they\nwill not be asked to log in again.',
      ),
    ),
  ),
  remember_for: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'RememberFor sets how long the authentication should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered for the duration of the browser session (using a session cookie).',
      ),
    ),
  ),
  subject: v.pipe(
    v.string(),
    v.description('Subject is the user ID of the end-user that authenticated.'),
  ),
})

export type AcceptOAuth2LoginRequest = v.InferOutput<typeof AcceptOAuth2LoginRequestSchema>

export const CreateJsonWebKeySetSchema = v.pipe(
  v.object({
    alg: v.pipe(
      v.string(),
      v.description(
        'JSON Web Key Algorithm\n\nThe algorithm to be used for creating the key. Supports `RS256`, `ES256`, `ES512`, `HS512`, and `HS256`.',
      ),
    ),
    kid: v.pipe(
      v.string(),
      v.description('JSON Web Key ID\n\nThe Key ID of the key to be created.'),
    ),
    use: v.pipe(
      v.string(),
      v.description(
        'JSON Web Key Use\n\nThe "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Valid values are "enc" and "sig".',
      ),
    ),
  }),
  v.description('Create JSON Web Key Set Request Body'),
)

export type CreateJsonWebKeySet = v.InferOutput<typeof CreateJsonWebKeySetSchema>

export const CredentialSupportedDraft00Schema = v.pipe(
  v.partial(
    v.object({
      cryptographic_binding_methods_supported: v.pipe(
        v.array(v.string()),
        v.description(
          'OpenID Connect Verifiable Credentials Cryptographic Binding Methods Supported\n\nContains a list of cryptographic binding methods supported for signing the proof.',
        ),
      ),
      cryptographic_suites_supported: v.pipe(
        v.array(v.string()),
        v.description(
          'OpenID Connect Verifiable Credentials Cryptographic Suites Supported\n\nContains a list of cryptographic suites methods supported for signing the proof.',
        ),
      ),
      format: v.pipe(
        v.string(),
        v.description(
          'OpenID Connect Verifiable Credentials Format\n\nContains the format that is supported by this authorization server.',
        ),
      ),
      types: v.pipe(
        v.array(v.string()),
        v.description(
          'OpenID Connect Verifiable Credentials Types\n\nContains the types of verifiable credentials supported.',
        ),
      ),
    }),
  ),
  v.description('Includes information about the supported verifiable credentials.'),
)

export type CredentialSupportedDraft00 = v.InferOutput<typeof CredentialSupportedDraft00Schema>

export const DeviceAuthorizationSchema = v.pipe(
  v.partial(
    v.object({
      device_code: v.pipe(
        v.string(),
        v.description('The device verification code.'),
        v.metadata({ examples: ['ory_dc_smldfksmdfkl.mslkmlkmlk'] }),
      ),
      expires_in: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The lifetime in seconds of the "device_code" and "user_code".'),
        v.metadata({ examples: [16830] }),
      ),
      interval: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The minimum amount of time in seconds that the client\nSHOULD wait between polling requests to the token endpoint.  If no\nvalue is provided, clients MUST use 5 as the default.',
        ),
        v.metadata({ examples: [5] }),
      ),
      user_code: v.pipe(
        v.string(),
        v.description('The end-user verification code.'),
        v.metadata({ examples: ['AAAAAA'] }),
      ),
      verification_uri: v.pipe(
        v.string(),
        v.description(
          'The end-user verification URI on the authorization\nserver.  The URI should be short and easy to remember as end users\nwill be asked to manually type it into their user agent.',
        ),
        v.metadata({ examples: ['https://auth.ory.sh/tv'] }),
      ),
      verification_uri_complete: v.pipe(
        v.string(),
        v.description(
          'A verification URI that includes the "user_code" (or\nother information with the same function as the "user_code"),\nwhich is designed for non-textual transmission.',
        ),
        v.metadata({ examples: ['https://auth.ory.sh/tv?user_code=AAAAAA'] }),
      ),
    }),
  ),
  v.description("# Ory's OAuth 2.0 Device Authorization API"),
)

export type DeviceAuthorization = v.InferOutput<typeof DeviceAuthorizationSchema>

export const ErrorOAuth2Schema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(v.string(), v.description('Error')),
      error_debug: v.pipe(
        v.string(),
        v.description('Error Debug Information\n\nOnly available in dev mode.'),
      ),
      error_description: v.pipe(v.string(), v.description('Error Description')),
      error_hint: v.pipe(
        v.string(),
        v.description('Error Hint\n\nHelps the user identify the error cause.'),
        v.metadata({ examples: ['The redirect URL is not allowed.'] }),
      ),
      status_code: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('HTTP Status Code'),
        v.metadata({ examples: [401] }),
      ),
    }),
  ),
  v.description('Error'),
)

export type ErrorOAuth2 = v.InferOutput<typeof ErrorOAuth2Schema>

export const GenericErrorSchema = v.object({
  code: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The status code'),
      v.metadata({ examples: [404] }),
    ),
  ),
  debug: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
      ),
      v.metadata({ examples: ['SQL field "foo" is not a bool.'] }),
    ),
  ),
  details: v.optional(v.pipe(v.any(), v.description('Further error details'))),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The error ID\n\nUseful when trying to identify various errors in application logic.',
      ),
    ),
  ),
  message: v.pipe(
    v.string(),
    v.description("Error message\n\nThe error's message."),
    v.metadata({ examples: ['The resource could not be found'] }),
  ),
  reason: v.optional(
    v.pipe(
      v.string(),
      v.description('A human-readable reason for the error'),
      v.metadata({ examples: ['User with ID 1234 does not exist.'] }),
    ),
  ),
  request: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
      ),
      v.metadata({ examples: ['d7ef54b1-ec15-46e6-bccb-524b82c035e6'] }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description('The status description'),
      v.metadata({ examples: ['Not Found'] }),
    ),
  ),
})

export type GenericError = v.InferOutput<typeof GenericErrorSchema>

export const HealthNotReadyStatusSchema = v.partial(
  v.object({
    errors: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Errors contains a list of errors that caused the not ready status.'),
    ),
  }),
)

export type HealthNotReadyStatus = v.InferOutput<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = v.partial(
  v.object({ status: v.pipe(v.string(), v.description('Status always contains "ok".')) }),
)

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const IntrospectedOAuth2TokenSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description(
        'Active is a boolean indicator of whether or not the presented token\nis currently active.  The specifics of a token\'s "active" state\nwill vary depending on the implementation of the authorization\nserver and the information it keeps about its tokens, but a "true"\nvalue return for the "active" property will generally indicate\nthat a given token has been issued by this authorization server,\nhas not been revoked by the resource owner, and is within its\ngiven time window of validity (e.g., after its issuance time and\nbefore its expiration time).',
      ),
    ),
    aud: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description("Audience contains a list of the token's intended audiences."),
      ),
    ),
    client_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ID is a client identifier for the OAuth 2.0 client that\nrequested this token.',
        ),
      ),
    ),
    exp: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Expires at is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token will expire.',
        ),
      ),
    ),
    ext: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description('Extra is arbitrary data set by the session.'),
      ),
    ),
    iat: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Issued at is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token was\noriginally issued.',
        ),
      ),
    ),
    iss: v.optional(
      v.pipe(
        v.string(),
        v.description('IssuerURL is a string representing the issuer of this token'),
      ),
    ),
    nbf: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'NotBefore is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token is not to be\nused before.',
        ),
      ),
    ),
    obfuscated_subject: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ObfuscatedSubject is set when the subject identifier algorithm was set to "pairwise" during authorization.\nIt is the `sub` value of the ID Token that was issued.',
        ),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Scope is a JSON string containing a space-separated list of\nscopes associated with this token.',
        ),
      ),
    ),
    sub: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Subject of the token, as defined in JWT [RFC7519].\nUsually a machine-readable identifier of the resource owner who\nauthorized this token.',
        ),
      ),
    ),
    token_type: v.optional(
      v.pipe(
        v.string(),
        v.description("TokenType is the introspected token's type, typically `Bearer`."),
      ),
    ),
    token_use: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "TokenUse is the introspected token's use, for example `access_token` or `refresh_token`.",
        ),
      ),
    ),
    username: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Username is a human-readable identifier for the resource owner who\nauthorized this token.',
        ),
      ),
    ),
  }),
  v.description(
    "Introspection contains an access token's session data as specified by\n[IETF RFC 7662](https://tools.ietf.org/html/rfc7662)",
  ),
)

export type IntrospectedOAuth2Token = v.InferOutput<typeof IntrospectedOAuth2TokenSchema>

export const JsonPatchSchema = v.pipe(
  v.object({
    from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This field is used together with operation "move" and uses JSON Pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        ),
        v.metadata({ examples: ['/name'] }),
      ),
    ),
    op: v.pipe(
      v.string(),
      v.description(
        'The operation to be performed. One of "add", "remove", "replace", "move", "copy", or "test".',
      ),
      v.metadata({ examples: ['replace'] }),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        'The path to the target path. Uses JSON pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
      ),
      v.metadata({ examples: ['/name'] }),
    ),
    value: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'The value to be used within the operations.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        ),
        v.metadata({ examples: ['foobar'] }),
      ),
    ),
  }),
  v.description('A JSONPatch document as defined by RFC 6902'),
)

export type JsonPatch = v.InferOutput<typeof JsonPatchSchema>

export const JsonPatchDocumentSchema = v.pipe(
  v.array(JsonPatchSchema),
  v.description('A JSONPatchDocument request'),
)

export type JsonPatchDocument = v.InferOutput<typeof JsonPatchDocumentSchema>

export const KeysetPaginationRequestParametersSchema = v.pipe(
  v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
        250n,
      ),
      v.description(
        'Items per Page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      ),
    ),
    page_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
        ),
      ),
    ),
  }),
  v.description(
    'For details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  ),
)

export type KeysetPaginationRequestParameters = v.InferOutput<
  typeof KeysetPaginationRequestParametersSchema
>

export const KeysetPaginationResponseHeadersSchema = v.pipe(
  v.partial(
    v.object({
      link: v.pipe(
        v.string(),
        v.description(
          'The Link HTTP Header\n\nThe `Link` header contains a comma-delimited list of links to the following pages:\n\nfirst: The first page of results.\nnext: The next page of results.\n\nPages are omitted if they do not exist. For example, if there is no next page, the `next` link is omitted. Examples:\n\n</admin/sessions?page_size=250&page_token={last_item_uuid}; rel="first",/admin/sessions?page_size=250&page_token=>; rel="next"',
        ),
      ),
    }),
  ),
  v.description(
    'The `Link` HTTP header contains multiple links (`first`, `next`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/sessions?page_size=250&page_token=>; rel="first"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  ),
)

export type KeysetPaginationResponseHeaders = v.InferOutput<
  typeof KeysetPaginationResponseHeadersSchema
>

export const NullInt64Schema = v.nullable(v.pipe(v.number(), v.integer()))

export type NullInt64 = v.InferOutput<typeof NullInt64Schema>

export const OAuth2ClientTokenLifespansSchema = v.pipe(
  v.partial(
    v.object({
      authorization_code_grant_access_token_lifespan: NullDurationSchema,
      authorization_code_grant_id_token_lifespan: NullDurationSchema,
      authorization_code_grant_refresh_token_lifespan: NullDurationSchema,
      client_credentials_grant_access_token_lifespan: NullDurationSchema,
      device_authorization_grant_access_token_lifespan: NullDurationSchema,
      device_authorization_grant_id_token_lifespan: NullDurationSchema,
      device_authorization_grant_refresh_token_lifespan: NullDurationSchema,
      implicit_grant_access_token_lifespan: NullDurationSchema,
      implicit_grant_id_token_lifespan: NullDurationSchema,
      jwt_bearer_grant_access_token_lifespan: NullDurationSchema,
      refresh_token_grant_access_token_lifespan: NullDurationSchema,
      refresh_token_grant_id_token_lifespan: NullDurationSchema,
      refresh_token_grant_refresh_token_lifespan: NullDurationSchema,
    }),
  ),
  v.description('Lifespans of different token types issued for this OAuth 2.0 Client.'),
)

export type OAuth2ClientTokenLifespans = v.InferOutput<typeof OAuth2ClientTokenLifespansSchema>

export const OAuth2ConsentRequestOpenIDConnectContextSchema = v.partial(
  v.object({
    acr_values: v.pipe(
      v.array(v.string()),
      v.description(
        'ACRValues is the Authentication AuthorizationContext Class Reference requested in the OAuth 2.0 Authorization request.\nIt is a parameter defined by OpenID Connect and expresses which level of authentication (e.g. 2FA) is required.\n\nOpenID Connect defines it as follows:\n> Requested Authentication AuthorizationContext Class Reference values. Space-separated string that specifies the acr values\nthat the Authorization Server is being requested to use for processing this Authentication Request, with the\nvalues appearing in order of preference. The Authentication AuthorizationContext Class satisfied by the authentication\nperformed is returned as the acr Claim Value, as specified in Section 2. The acr Claim is requested as a\nVoluntary Claim by this parameter.',
      ),
    ),
    display: v.pipe(
      v.string(),
      v.description(
        'Display is a string value that specifies how the Authorization Server displays the authentication and consent user interface pages to the End-User.\nThe defined values are:\npage: The Authorization Server SHOULD display the authentication and consent UI consistent with a full User Agent page view. If the display parameter is not specified, this is the default display mode.\npopup: The Authorization Server SHOULD display the authentication and consent UI consistent with a popup User Agent window. The popup User Agent window should be of an appropriate size for a login-focused dialog and should not obscure the entire window that it is popping up over.\ntouch: The Authorization Server SHOULD display the authentication and consent UI consistent with a device that leverages a touch interface.\nwap: The Authorization Server SHOULD display the authentication and consent UI consistent with a "feature phone" type display.\n\nThe Authorization Server MAY also attempt to detect the capabilities of the User Agent and present an appropriate display.',
      ),
    ),
    id_token_hint_claims: v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "IDTokenHintClaims are the claims of the ID Token previously issued by the Authorization Server being passed as a hint about the\nEnd-User's current or past authenticated session with the Client.",
      ),
    ),
    login_hint: v.pipe(
      v.string(),
      v.description(
        'LoginHint hints about the login identifier the End-User might use to log in (if necessary).\nThis hint can be used by an RP if it first asks the End-User for their e-mail address (or other identifier)\nand then wants to pass that value as a hint to the discovered authorization service. This value MAY also be a\nphone number in the format specified for the phone_number Claim. The use of this parameter is optional.',
      ),
    ),
    ui_locales: v.pipe(
      v.array(v.string()),
      v.description(
        'UILocales is the End-User\'id preferred languages and scripts for the user interface, represented as a\nspace-separated list of BCP47 [RFC5646] language tag values, ordered by preference. For instance, the value\n"fr-CA fr en" represents a preference for French as spoken in Canada, then French (without a region designation),\nfollowed by English (without a region designation). An error SHOULD NOT result if some or all of the requested\nlocales are not supported by the OpenID Provider.',
      ),
    ),
  }),
)

export type OAuth2ConsentRequestOpenIDConnectContext = v.InferOutput<
  typeof OAuth2ConsentRequestOpenIDConnectContextSchema
>

export const OAuth2ConsentRequestSchema = v.object({
  acr: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'ACR represents the Authentication AuthorizationContext Class Reference value for this authentication session. You can use it\nto express that, for example, a user authenticated using two factor authentication.',
      ),
    ),
  ),
  amr: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'AMR is the Authentication Methods References value for this\nauthentication session. You can use it to specify the method a user used to\nauthenticate. For example, if the acr indicates a user used two factor\nauthentication, the amr can express they used a software-secured key.',
      ),
    ),
  ),
  challenge: v.pipe(
    v.string(),
    v.description('Challenge is used to retrieve/accept/deny the consent request.'),
  ),
  client: v.optional(OAuth2ClientSchema),
  consent_request_id: v.optional(
    v.pipe(v.string(), v.description('ConsentRequestID is the ID of the consent request.')),
  ),
  context: v.optional(JSONRawMessageSchema),
  login_challenge: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'LoginChallenge is the login challenge this consent challenge belongs to. It can be used to associate\na login and consent request in the login & consent app.',
      ),
    ),
  ),
  login_session_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'LoginSessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag)\nthis ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false)\nthis will be a new random value. This value is used as the "sid" parameter in the ID Token and in OIDC Front-/Back-\nchannel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
      ),
    ),
  ),
  oidc_context: v.optional(OAuth2ConsentRequestOpenIDConnectContextSchema),
  request_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which\ninitiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but\nmight come in handy if you want to deal with additional request parameters.',
      ),
    ),
  ),
  requested_access_token_audience: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
      ),
    ),
  ),
  requested_scope: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
      ),
    ),
  ),
  skip: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Skip, if true, implies that the client has requested the same scopes from the same user previously.\nIf true, you must not ask the user to grant the requested scopes. You must however either allow or deny the\nconsent request using the usual API call.',
      ),
    ),
  ),
  subject: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope\nrequested by the OAuth 2.0 client.',
      ),
    ),
  ),
})

export type OAuth2ConsentRequest = v.InferOutput<typeof OAuth2ConsentRequestSchema>

export const OAuth2ConsentSessionSchema = v.pipe(
  v.partial(
    v.object({
      consent_request: OAuth2ConsentRequestSchema,
      consent_request_id: v.pipe(
        v.string(),
        v.description(
          'ConsentRequestID is the identifier of the consent request that initiated this consent session.',
        ),
      ),
      context: JSONRawMessageSchema,
      grant_access_token_audience: v.pipe(
        v.array(v.string()),
        v.description(
          'Audience Granted\n\nGrantedAudience sets the audience the user authorized the client to use. Should be a subset of `requested_access_token_audience`.',
        ),
      ),
      grant_scope: v.pipe(
        v.array(v.string()),
        v.description(
          'Scope Granted\n\nGrantScope sets the scope the user authorized the client to use. Should be a subset of `requested_scope`.',
        ),
      ),
      handled_at: NullTime2Schema,
      remember: v.pipe(
        v.boolean(),
        v.description(
          'Remember Consent\n\nRemember, if set to true, tells ORY Hydra to remember this consent authorization and reuse it if the same\nclient asks the same user for the same, or a subset of, scope.',
        ),
      ),
      remember_for: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Remember Consent For\n\nRememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
        ),
      ),
      session: AcceptOAuth2ConsentRequestSessionSchema,
    }),
  ),
  v.description('A completed OAuth 2.0 Consent Session.'),
)

export type OAuth2ConsentSession = v.InferOutput<typeof OAuth2ConsentSessionSchema>

export const OAuth2ConsentSessionsSchema = v.pipe(
  v.array(OAuth2ConsentSessionSchema),
  v.description('List of OAuth 2.0 Consent Sessions'),
)

export type OAuth2ConsentSessions = v.InferOutput<typeof OAuth2ConsentSessionsSchema>

export const OAuth2LoginRequestSchema = v.object({
  challenge: v.pipe(v.string(), v.description('ID is the identifier of the login request.')),
  client: OAuth2ClientSchema,
  oidc_context: v.optional(OAuth2ConsentRequestOpenIDConnectContextSchema),
  request_url: v.pipe(
    v.string(),
    v.description(
      'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which\ninitiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but\nmight come in handy if you want to deal with additional request parameters.',
    ),
  ),
  requested_access_token_audience: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
      ),
    ),
  ),
  requested_scope: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
      ),
    ),
  ),
  session_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'SessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag)\nthis ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false)\nthis will be a new random value. This value is used as the "sid" parameter in the ID Token and in OIDC Front-/Back-\nchannel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
      ),
    ),
  ),
  skip: v.pipe(
    v.boolean(),
    v.description(
      'Skip, if true, implies that the client has requested the same scopes from the same user previously.\nIf true, you can skip asking the user to grant the requested scopes, and simply forward the user to the redirect URL.\n\nThis feature allows you to update / set session information.',
    ),
  ),
  subject: v.pipe(
    v.string(),
    v.description(
      'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope\nrequested by the OAuth 2.0 client. If this value is set and `skip` is true, you MUST include this subject type\nwhen accepting the login request, or the request will fail.',
    ),
  ),
})

export type OAuth2LoginRequest = v.InferOutput<typeof OAuth2LoginRequestSchema>

export const OAuth2LogoutRequestSchema = v.partial(
  v.object({
    challenge: v.pipe(
      v.string(),
      v.description('Challenge is used to retrieve/accept/deny the logout request.'),
    ),
    client: OAuth2ClientSchema,
    expires_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    request_url: v.pipe(
      v.string(),
      v.description('RequestURL is the original Logout URL requested.'),
    ),
    requested_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    rp_initiated: v.pipe(
      v.boolean(),
      v.description(
        'RPInitiated is set to true if the request was initiated by a Relying Party (RP), also known as an OAuth 2.0 Client.',
      ),
    ),
    sid: v.pipe(
      v.string(),
      v.description('SessionID is the login session ID that was requested to log out.'),
    ),
    subject: v.pipe(
      v.string(),
      v.description('Subject is the user for whom the logout was requested.'),
    ),
  }),
)

export type OAuth2LogoutRequest = v.InferOutput<typeof OAuth2LogoutRequestSchema>

export const OAuth2RedirectToSchema = v.pipe(
  v.object({
    redirect_to: v.pipe(
      v.string(),
      v.description(
        "RedirectURL is the URL which you should redirect the user's browser to once the authentication process is completed.",
      ),
    ),
  }),
  v.description('Contains a redirect URL used to complete a login, consent, or logout request.'),
)

export type OAuth2RedirectTo = v.InferOutput<typeof OAuth2RedirectToSchema>

export const OAuth2TokenExchangeSchema = v.pipe(
  v.partial(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description('The access token issued by the authorization server.'),
      ),
      expires_in: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The lifetime in seconds of the access token. For\nexample, the value "3600" denotes that the access token will\nexpire in one hour from the time the response was generated.',
        ),
      ),
      id_token: v.pipe(
        v.string(),
        v.description('To retrieve a refresh token request the id_token scope.'),
      ),
      refresh_token: v.pipe(
        v.string(),
        v.description(
          'The refresh token, which can be used to obtain new\naccess tokens. To retrieve it add the scope "offline" to your access token request.',
        ),
      ),
      scope: v.pipe(v.string(), v.description('The scope of the access token')),
      token_type: v.pipe(v.string(), v.description('The type of the token issued')),
    }),
  ),
  v.description('OAuth2 Token Exchange Result'),
)

export type OAuth2TokenExchange = v.InferOutput<typeof OAuth2TokenExchangeSchema>

export const OidcConfigurationSchema = v.pipe(
  v.object({
    authorization_endpoint: v.pipe(
      v.string(),
      v.description('OAuth 2.0 Authorization Endpoint URL'),
      v.metadata({ examples: ['https://playground.ory.sh/ory-hydra/public/oauth2/auth'] }),
    ),
    backchannel_logout_session_supported: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the OP can pass a sid (session ID) Claim in the Logout Token to identify the RP\nsession with the OP. If supported, the sid Claim is also included in ID Tokens issued by the OP',
        ),
      ),
    ),
    backchannel_logout_supported: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'OpenID Connect Back-Channel Logout Supported\n\nBoolean value specifying whether the OP supports back-channel logout, with true indicating support.',
        ),
      ),
    ),
    claims_parameter_supported: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'OpenID Connect Claims Parameter Parameter Supported\n\nBoolean value specifying whether the OP supports use of the claims parameter, with true indicating support.',
        ),
      ),
    ),
    claims_supported: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OpenID Connect Supported Claims\n\nJSON array containing a list of the Claim Names of the Claims that the OpenID Provider MAY be able to supply\nvalues for. Note that for privacy or other reasons, this might not be an exhaustive list.',
        ),
      ),
    ),
    code_challenge_methods_supported: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OAuth 2.0 PKCE Supported Code Challenge Methods\n\nJSON array containing a list of Proof Key for Code Exchange (PKCE) [RFC7636] code challenge methods supported\nby this authorization server.',
        ),
      ),
    ),
    credentials_endpoint_draft_00: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OpenID Connect Verifiable Credentials Endpoint\n\nContains the URL of the Verifiable Credentials Endpoint.',
        ),
      ),
    ),
    credentials_supported_draft_00: v.optional(
      v.pipe(
        v.array(CredentialSupportedDraft00Schema),
        v.description(
          'OpenID Connect Verifiable Credentials Supported\n\nJSON array containing a list of the Verifiable Credentials supported by this authorization server.',
        ),
      ),
    ),
    device_authorization_endpoint: v.pipe(
      v.string(),
      v.description('OAuth 2.0 Device Authorization Endpoint URL'),
      v.metadata({ examples: ['https://playground.ory.sh/ory-hydra/public/oauth2/device/oauth'] }),
    ),
    end_session_endpoint: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OpenID Connect End-Session Endpoint\n\nURL at the OP to which an RP can perform a redirect to request that the End-User be logged out at the OP.',
        ),
      ),
    ),
    frontchannel_logout_session_supported: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the OP can pass iss (issuer) and sid (session ID) query parameters to identify\nthe RP session with the OP when the frontchannel_logout_uri is used. If supported, the sid Claim is also\nincluded in ID Tokens issued by the OP.',
        ),
      ),
    ),
    frontchannel_logout_supported: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'OpenID Connect Front-Channel Logout Supported\n\nBoolean value specifying whether the OP supports HTTP-based logout, with true indicating support.',
        ),
      ),
    ),
    grant_types_supported: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OAuth 2.0 Supported Grant Types\n\nJSON array containing a list of the OAuth 2.0 Grant Type values that this OP supports.',
        ),
      ),
    ),
    id_token_signed_response_alg: v.pipe(
      v.array(v.string()),
      v.description(
        'OpenID Connect Default ID Token Signing Algorithms\n\nAlgorithm used to sign OpenID Connect ID Tokens.',
      ),
    ),
    id_token_signing_alg_values_supported: v.pipe(
      v.array(v.string()),
      v.description(
        'OpenID Connect Supported ID Token Signing Algorithms\n\nJSON array containing a list of the JWS signing algorithms (alg values) supported by the OP for the ID Token\nto encode the Claims in a JWT.',
      ),
    ),
    issuer: v.pipe(
      v.string(),
      v.description(
        'OpenID Connect Issuer URL\n\nAn URL using the https scheme with no query or fragment component that the OP asserts as its IssuerURL Identifier.\nIf IssuerURL discovery is supported , this value MUST be identical to the issuer value returned\nby WebFinger. This also MUST be identical to the iss Claim value in ID Tokens issued from this IssuerURL.',
      ),
      v.metadata({ examples: ['https://playground.ory.sh/ory-hydra/public/'] }),
    ),
    jwks_uri: v.pipe(
      v.string(),
      v.description(
        "OpenID Connect Well-Known JSON Web Keys URL\n\nURL of the OP's JSON Web Key Set [JWK] document. This contains the signing key(s) the RP uses to validate\nsignatures from the OP. The JWK Set MAY also contain the Server's encryption key(s), which are used by RPs\nto encrypt requests to the Server. When both signing and encryption keys are made available, a use (Key Use)\nparameter value is REQUIRED for all keys in the referenced JWK Set to indicate each key's intended usage.\nAlthough some algorithms allow the same key to be used for both signatures and encryption, doing so is\nNOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used to provide X.509 representations of\nkeys provided. When used, the bare key values MUST still be present and MUST match those in the certificate.",
      ),
      v.metadata({ examples: ['https://{slug}.projects.oryapis.com/.well-known/jwks.json'] }),
    ),
    registration_endpoint: v.optional(
      v.pipe(
        v.string(),
        v.description('OpenID Connect Dynamic Client Registration Endpoint URL'),
        v.metadata({ examples: ['https://playground.ory.sh/ory-hydra/admin/client'] }),
      ),
    ),
    request_object_signing_alg_values_supported: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OpenID Connect Supported Request Object Signing Algorithms\n\nJSON array containing a list of the JWS signing algorithms (alg values) supported by the OP for Request Objects,\nwhich are described in Section 6.1 of OpenID Connect Core 1.0 [OpenID.Core]. These algorithms are used both when\nthe Request Object is passed by value (using the request parameter) and when it is passed by reference\n(using the request_uri parameter).',
        ),
      ),
    ),
    request_parameter_supported: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'OpenID Connect Request Parameter Supported\n\nBoolean value specifying whether the OP supports use of the request parameter, with true indicating support.',
        ),
      ),
    ),
    request_uri_parameter_supported: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'OpenID Connect Request URI Parameter Supported\n\nBoolean value specifying whether the OP supports use of the request_uri parameter, with true indicating support.',
        ),
      ),
    ),
    require_request_uri_registration: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'OpenID Connect Requires Request URI Registration\n\nBoolean value specifying whether the OP requires any request_uri values used to be pre-registered\nusing the request_uris registration parameter.',
        ),
      ),
    ),
    response_modes_supported: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OAuth 2.0 Supported Response Modes\n\nJSON array containing a list of the OAuth 2.0 response_mode values that this OP supports.',
        ),
      ),
    ),
    response_types_supported: v.pipe(
      v.array(v.string()),
      v.description(
        'OAuth 2.0 Supported Response Types\n\nJSON array containing a list of the OAuth 2.0 response_type values that this OP supports. Dynamic OpenID\nProviders MUST support the code, id_token, and the token id_token Response Type values.',
      ),
    ),
    revocation_endpoint: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "OAuth 2.0 Token Revocation URL\n\nURL of the authorization server's OAuth 2.0 revocation endpoint.",
        ),
      ),
    ),
    scopes_supported: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OAuth 2.0 Supported Scope Values\n\nJSON array containing a list of the OAuth 2.0 [RFC6749] scope values that this server supports. The server MUST\nsupport the openid scope value. Servers MAY choose not to advertise some supported scope values even when this parameter is used',
        ),
      ),
    ),
    subject_types_supported: v.pipe(
      v.array(v.string()),
      v.description(
        'OpenID Connect Supported Subject Types\n\nJSON array containing a list of the Subject Identifier types that this OP supports. Valid types include\npairwise and public.',
      ),
    ),
    token_endpoint: v.pipe(
      v.string(),
      v.description('OAuth 2.0 Token Endpoint URL'),
      v.metadata({ examples: ['https://playground.ory.sh/ory-hydra/public/oauth2/token'] }),
    ),
    token_endpoint_auth_methods_supported: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OAuth 2.0 Supported Client Authentication Methods\n\nJSON array containing a list of Client Authentication methods supported by this Token Endpoint. The options are\nclient_secret_post, client_secret_basic, client_secret_jwt, and private_key_jwt, as described in Section 9 of OpenID Connect Core 1.0',
        ),
      ),
    ),
    userinfo_endpoint: v.optional(
      v.pipe(
        v.string(),
        v.description("OpenID Connect Userinfo URL\n\nURL of the OP's UserInfo Endpoint."),
      ),
    ),
    userinfo_signed_response_alg: v.pipe(
      v.array(v.string()),
      v.description(
        'OpenID Connect User Userinfo Signing Algorithm\n\nAlgorithm used to sign OpenID Connect Userinfo Responses.',
      ),
    ),
    userinfo_signing_alg_values_supported: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'OpenID Connect Supported Userinfo Signing Algorithm\n\nJSON array containing a list of the JWS [JWS] signing algorithms (alg values) [JWA] supported by the UserInfo Endpoint to encode the Claims in a JWT [JWT].',
        ),
      ),
    ),
  }),
  v.description(
    'Includes links to several endpoints (for example `/oauth2/token`) and exposes information on supported signature algorithms\namong others.',
  ),
)

export type OidcConfiguration = v.InferOutput<typeof OidcConfigurationSchema>

export const OidcUserInfoSchema = v.pipe(
  v.partial(
    v.object({
      birthdate: v.pipe(
        v.string(),
        v.description(
          "End-User's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format. The year MAY be 0000, indicating that it is omitted. To represent only the year, YYYY format is allowed. Note that depending on the underlying platform's date related function, providing just year can result in varying month and day, so the implementers need to take this factor into account to correctly process the dates.",
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description(
          "End-User's preferred e-mail address. Its value MUST conform to the RFC 5322 [RFC5322] addr-spec syntax. The RP MUST NOT rely upon this value being unique, as discussed in Section 5.7.",
        ),
      ),
      email_verified: v.pipe(
        v.boolean(),
        v.description(
          "True if the End-User's e-mail address has been verified; otherwise false. When this Claim Value is true, this means that the OP took affirmative steps to ensure that this e-mail address was controlled by the End-User at the time the verification was performed. The means by which an e-mail address is verified is context-specific, and dependent upon the trust framework or contractual agreements within which the parties are operating.",
        ),
      ),
      family_name: v.pipe(
        v.string(),
        v.description(
          'Surname(s) or last name(s) of the End-User. Note that in some cultures, people can have multiple family names or no family name; all can be present, with the names being separated by space characters.',
        ),
      ),
      gender: v.pipe(
        v.string(),
        v.description(
          "End-User's gender. Values defined by this specification are female and male. Other values MAY be used when neither of the defined values are applicable.",
        ),
      ),
      given_name: v.pipe(
        v.string(),
        v.description(
          'Given name(s) or first name(s) of the End-User. Note that in some cultures, people can have multiple given names; all can be present, with the names being separated by space characters.',
        ),
      ),
      locale: v.pipe(
        v.string(),
        v.description(
          "End-User's locale, represented as a BCP47 [RFC5646] language tag. This is typically an ISO 639-1 Alpha-2 [ISO639‑1] language code in lowercase and an ISO 3166-1 Alpha-2 [ISO3166‑1] country code in uppercase, separated by a dash. For example, en-US or fr-CA. As a compatibility note, some implementations have used an underscore as the separator rather than a dash, for example, en_US; Relying Parties MAY choose to accept this locale syntax as well.",
        ),
      ),
      middle_name: v.pipe(
        v.string(),
        v.description(
          'Middle name(s) of the End-User. Note that in some cultures, people can have multiple middle names; all can be present, with the names being separated by space characters. Also note that in some cultures, middle names are not used.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "End-User's full name in displayable form including all name parts, possibly including titles and suffixes, ordered according to the End-User's locale and preferences.",
        ),
      ),
      nickname: v.pipe(
        v.string(),
        v.description(
          'Casual name of the End-User that may or may not be the same as the given_name. For instance, a nickname value of Mike might be returned alongside a given_name value of Michael.',
        ),
      ),
      phone_number: v.pipe(
        v.string(),
        v.description(
          "End-User's preferred telephone number. E.164 [E.164] is RECOMMENDED as the format of this Claim, for example, +1 (425) 555-1212 or +56 (2) 687 2400. If the phone number contains an extension, it is RECOMMENDED that the extension be represented using the RFC 3966 [RFC3966] extension syntax, for example, +1 (604) 555-1234;ext=5678.",
        ),
      ),
      phone_number_verified: v.pipe(
        v.boolean(),
        v.description(
          "True if the End-User's phone number has been verified; otherwise false. When this Claim Value is true, this means that the OP took affirmative steps to ensure that this phone number was controlled by the End-User at the time the verification was performed. The means by which a phone number is verified is context-specific, and dependent upon the trust framework or contractual agreements within which the parties are operating. When true, the phone_number Claim MUST be in E.164 format and any extensions MUST be represented in RFC 3966 format.",
        ),
      ),
      picture: v.pipe(
        v.string(),
        v.description(
          "URL of the End-User's profile picture. This URL MUST refer to an image file (for example, a PNG, JPEG, or GIF image file), rather than to a Web page containing an image. Note that this URL SHOULD specifically reference a profile photo of the End-User suitable for displaying when describing the End-User, rather than an arbitrary photo taken by the End-User.",
        ),
      ),
      preferred_username: v.pipe(
        v.string(),
        v.description(
          'Non-unique shorthand name by which the End-User wishes to be referred to at the RP, such as janedoe or j.doe. This value MAY be any valid JSON string including special characters such as @, /, or whitespace.',
        ),
      ),
      profile: v.pipe(
        v.string(),
        v.description(
          "URL of the End-User's profile page. The contents of this Web page SHOULD be about the End-User.",
        ),
      ),
      sub: v.pipe(
        v.string(),
        v.description('Subject - Identifier for the End-User at the IssuerURL.'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "Time the End-User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
        ),
      ),
      website: v.pipe(
        v.string(),
        v.description(
          "URL of the End-User's Web page or blog. This Web page SHOULD contain information published by the End-User or an organization that the End-User is affiliated with.",
        ),
      ),
      zoneinfo: v.pipe(
        v.string(),
        v.description(
          "String from zoneinfo [zoneinfo] time zone database representing the End-User's time zone. For example, Europe/Paris or America/Los_Angeles.",
        ),
      ),
    }),
  ),
  v.description('OpenID Connect Userinfo'),
)

export type OidcUserInfo = v.InferOutput<typeof OidcUserInfoSchema>

export const RejectOAuth2RequestSchema = v.partial(
  v.object({
    error: v.pipe(
      v.string(),
      v.description(
        'The error should follow the OAuth2 error format (e.g. `invalid_request`, `login_required`).\n\nDefaults to `request_denied`.',
      ),
    ),
    error_debug: v.pipe(
      v.string(),
      v.description(
        'Debug contains information to help resolve the problem as a developer. Usually not exposed\nto the public but only in the server logs.',
      ),
    ),
    error_description: v.pipe(
      v.string(),
      v.description('Description of the error in a human readable format.'),
    ),
    error_hint: v.pipe(v.string(), v.description('Hint to help resolve the error.')),
    status_code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Represents the HTTP status code of the error (e.g. 401 or 403)\n\nDefaults to 400',
      ),
    ),
  }),
)

export type RejectOAuth2Request = v.InferOutput<typeof RejectOAuth2RequestSchema>

export const TokenPaginationSchema = v.object({
  page_size: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      250n,
    ),
    v.description(
      'Items per page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    ),
  ),
  page_token: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      ),
    ),
  ),
})

export type TokenPagination = v.InferOutput<typeof TokenPaginationSchema>

export const TokenPaginationHeadersSchema = v.partial(
  v.object({
    link: v.pipe(
      v.string(),
      v.description(
        'The link header contains pagination links.\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).\n\nin: header',
      ),
    ),
    'x-total-count': v.pipe(
      v.string(),
      v.description('The total number of clients.\n\nin: header'),
    ),
  }),
)

export type TokenPaginationHeaders = v.InferOutput<typeof TokenPaginationHeadersSchema>

export const TokenPaginationRequestParametersSchema = v.pipe(
  v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(500n),
        ),
        250n,
      ),
      v.description(
        'Items per Page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      ),
    ),
    page_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
        ),
      ),
    ),
  }),
  v.description(
    'The `Link` HTTP header contains multiple links (`first`, `next`, `last`, `previous`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/clients?page_size={limit}&page_token={offset}>; rel="{page}"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  ),
)

export type TokenPaginationRequestParameters = v.InferOutput<
  typeof TokenPaginationRequestParametersSchema
>

export const TokenPaginationResponseHeadersSchema = v.pipe(
  v.partial(
    v.object({
      link: v.pipe(
        v.string(),
        v.description(
          'The Link HTTP Header\n\nThe `Link` header contains a comma-delimited list of links to the following pages:\n\nfirst: The first page of results.\nnext: The next page of results.\nprev: The previous page of results.\nlast: The last page of results.\n\nPages are omitted if they do not exist. For example, if there is no next page, the `next` link is omitted. Examples:\n\n</clients?page_size=5&page_token=0>; rel="first",</clients?page_size=5&page_token=15>; rel="next",</clients?page_size=5&page_token=5>; rel="prev",</clients?page_size=5&page_token=20>; rel="last"',
        ),
      ),
      'x-total-count': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The X-Total-Count HTTP Header\n\nThe `X-Total-Count` header contains the total number of items in the collection.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Link` HTTP header contains multiple links (`first`, `next`, `last`, `previous`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/clients?page_size={limit}&page_token={offset}>; rel="{page}"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  ),
)

export type TokenPaginationResponseHeaders = v.InferOutput<
  typeof TokenPaginationResponseHeadersSchema
>

export const TrustOAuth2JwtGrantIssuerSchema = v.pipe(
  v.object({
    allow_any_subject: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The "allow_any_subject" indicates that the issuer is allowed to have any principal as the subject of the JWT.',
        ),
      ),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The "expires_at" indicates, when grant will expire, so we will reject assertion from "issuer" targeting "subject".',
      ),
    ),
    issuer: v.pipe(
      v.string(),
      v.description(
        'The "issuer" identifies the principal that issued the JWT assertion (same as "iss" claim in JWT).',
      ),
      v.metadata({ examples: ['https://jwt-idp.example.com'] }),
    ),
    jwk: JsonWebKeySchema,
    scope: v.pipe(
      v.array(v.string()),
      v.description(
        'The "scope" contains list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749])',
      ),
      v.metadata({ examples: [['openid', 'offline']] }),
    ),
    subject: v.optional(
      v.pipe(
        v.string(),
        v.description('The "subject" identifies the principal that is the subject of the JWT.'),
        v.metadata({ examples: ['mike@example.com'] }),
      ),
    ),
  }),
  v.description('Trust OAuth2 JWT Bearer Grant Type Issuer Request Body'),
)

export type TrustOAuth2JwtGrantIssuer = v.InferOutput<typeof TrustOAuth2JwtGrantIssuerSchema>

export const TrustedOAuth2JwtGrantJsonWebKeySchema = v.pipe(
  v.partial(
    v.object({
      kid: v.pipe(
        v.string(),
        v.description('The "key_id" is key unique identifier (same as kid header in jws/jwt).'),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426655440000'] }),
      ),
      set: v.pipe(
        v.string(),
        v.description(
          'The "set" is basically a name for a group(set) of keys. Will be the same as "issuer" in grant.',
        ),
        v.metadata({ examples: ['https://jwt-idp.example.com'] }),
      ),
    }),
  ),
  v.description('OAuth2 JWT Bearer Grant Type Issuer Trusted JSON Web Key'),
)

export type TrustedOAuth2JwtGrantJsonWebKey = v.InferOutput<
  typeof TrustedOAuth2JwtGrantJsonWebKeySchema
>

export const TrustedOAuth2JwtGrantIssuerSchema = v.pipe(
  v.partial(
    v.object({
      allow_any_subject: v.pipe(
        v.boolean(),
        v.description(
          'The "allow_any_subject" indicates that the issuer is allowed to have any principal as the subject of the JWT.',
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The "created_at" indicates, when grant was created.'),
      ),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The "expires_at" indicates, when grant will expire, so we will reject assertion from "issuer" targeting "subject".',
        ),
      ),
      id: v.pipe(v.string(), v.metadata({ examples: ['9edc811f-4e28-453c-9b46-4de65f00217f'] })),
      issuer: v.pipe(
        v.string(),
        v.description(
          'The "issuer" identifies the principal that issued the JWT assertion (same as "iss" claim in JWT).',
        ),
        v.metadata({ examples: ['https://jwt-idp.example.com'] }),
      ),
      public_key: TrustedOAuth2JwtGrantJsonWebKeySchema,
      scope: v.pipe(
        v.array(v.string()),
        v.description(
          'The "scope" contains list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749])',
        ),
        v.metadata({ examples: [['openid', 'offline']] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('The "subject" identifies the principal that is the subject of the JWT.'),
        v.metadata({ examples: ['mike@example.com'] }),
      ),
    }),
  ),
  v.description('OAuth2 JWT Bearer Grant Type Issuer Trust Relationship'),
)

export type TrustedOAuth2JwtGrantIssuer = v.InferOutput<typeof TrustedOAuth2JwtGrantIssuerSchema>

export const TrustedOAuth2JwtGrantIssuersSchema = v.pipe(
  v.array(TrustedOAuth2JwtGrantIssuerSchema),
  v.description('OAuth2 JWT Bearer Grant Type Issuer Trust Relationships'),
)

export type TrustedOAuth2JwtGrantIssuers = v.InferOutput<typeof TrustedOAuth2JwtGrantIssuersSchema>

export const UnexpectedErrorSchema = v.string()

export type UnexpectedError = v.InferOutput<typeof UnexpectedErrorSchema>

export const VerifiableCredentialPrimingResponseSchema = v.partial(
  v.object({
    c_nonce: v.string(),
    c_nonce_expires_in: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    error: v.string(),
    error_debug: v.string(),
    error_description: v.string(),
    error_hint: v.string(),
    format: v.string(),
    status_code: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type VerifiableCredentialPrimingResponse = v.InferOutput<
  typeof VerifiableCredentialPrimingResponseSchema
>

export const VerifiableCredentialResponseSchema = v.partial(
  v.object({ credential_draft_00: v.string(), format: v.string() }),
)

export type VerifiableCredentialResponse = v.InferOutput<typeof VerifiableCredentialResponseSchema>

export const VerifyUserCodeRequestSchema = v.partial(
  v.object({
    client: OAuth2ClientSchema,
    device_code_request_id: v.string(),
    request_url: v.pipe(
      v.string(),
      v.description('RequestURL is the original Device Authorization URL requested.'),
    ),
    requested_access_token_audience: v.pipe(
      v.array(v.string()),
      v.description(
        'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
      ),
    ),
    requested_scope: v.pipe(
      v.array(v.string()),
      v.description(
        'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
      ),
    ),
  }),
)

export type VerifyUserCodeRequest = v.InferOutput<typeof VerifyUserCodeRequestSchema>

export const VersionSchema = v.partial(
  v.object({ version: v.pipe(v.string(), v.description("Version is the service's version.")) }),
)

export type Version = v.InferOutput<typeof VersionSchema>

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
  content: { 'application/json': { schema: v.array(OAuth2ClientSchema) } },
  description: 'Paginated OAuth2 Client List Response',
}

export const getWellKnownJwksJsonHandler = defineHandler({ response: JsonWebKeySetSchema })

export const getWellKnownOpenidConfigurationHandler = defineHandler({
  response: OidcConfigurationSchema,
})

export const getAdminClientsHandler = defineHandler({
  query: v.object({
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      '250',
    ),
    page_token: v.optional(v.string()),
    client_name: v.optional(v.string()),
    owner: v.optional(v.string()),
  }),
  response: v.array(OAuth2ClientSchema),
})

export const postAdminClientsHandler = defineHandler({
  json: OAuth2ClientSchema,
  response: OAuth2ClientSchema,
})

export const getAdminClientsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: OAuth2ClientSchema,
})

export const putAdminClientsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: OAuth2ClientSchema,
  response: OAuth2ClientSchema,
})

export const deleteAdminClientsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchAdminClientsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: JsonPatchDocumentSchema,
  response: OAuth2ClientSchema,
})

export const putAdminClientsIdLifespansHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: OAuth2ClientTokenLifespansSchema,
  response: OAuth2ClientSchema,
})

export const postAdminClientsIdSecretsRotateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: OAuth2ClientSchema,
})

export const deleteAdminClientsIdSecretsRotateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: OAuth2ClientSchema,
})

export const getAdminKeysSetHandler = defineHandler({
  param: v.object({ set: v.string() }),
  response: JsonWebKeySetSchema,
})

export const putAdminKeysSetHandler = defineHandler({
  param: v.object({ set: v.string() }),
  json: JsonWebKeySetSchema,
  response: JsonWebKeySetSchema,
})

export const postAdminKeysSetHandler = defineHandler({
  param: v.object({ set: v.string() }),
  json: CreateJsonWebKeySetSchema,
  response: JsonWebKeySetSchema,
})

export const deleteAdminKeysSetHandler = defineHandler({ param: v.object({ set: v.string() }) })

export const getAdminKeysSetKidHandler = defineHandler({
  param: v.object({ set: v.string(), kid: v.string() }),
  response: JsonWebKeySetSchema,
})

export const putAdminKeysSetKidHandler = defineHandler({
  param: v.object({ set: v.string(), kid: v.string() }),
  json: JsonWebKeySchema,
  response: JsonWebKeySchema,
})

export const deleteAdminKeysSetKidHandler = defineHandler({
  param: v.object({ set: v.string(), kid: v.string() }),
})

export const getAdminOauth2AuthRequestsConsentHandler = defineHandler({
  query: v.object({ consent_challenge: v.string() }),
  response: OAuth2ConsentRequestSchema,
})

export const putAdminOauth2AuthRequestsConsentAcceptHandler = defineHandler({
  query: v.object({ consent_challenge: v.string() }),
  json: AcceptOAuth2ConsentRequestSchema,
  response: OAuth2RedirectToSchema,
})

export const putAdminOauth2AuthRequestsConsentRejectHandler = defineHandler({
  query: v.object({ consent_challenge: v.string() }),
  json: RejectOAuth2RequestSchema,
  response: OAuth2RedirectToSchema,
})

export const putAdminOauth2AuthRequestsDeviceAcceptHandler = defineHandler({
  query: v.object({ device_challenge: v.string() }),
  json: AcceptDeviceUserCodeRequestSchema,
  response: OAuth2RedirectToSchema,
})

export const getAdminOauth2AuthRequestsLoginHandler = defineHandler({
  query: v.object({ login_challenge: v.string() }),
  response: OAuth2LoginRequestSchema,
})

export const putAdminOauth2AuthRequestsLoginAcceptHandler = defineHandler({
  query: v.object({ login_challenge: v.string() }),
  json: AcceptOAuth2LoginRequestSchema,
  response: OAuth2RedirectToSchema,
})

export const putAdminOauth2AuthRequestsLoginRejectHandler = defineHandler({
  query: v.object({ login_challenge: v.string() }),
  json: RejectOAuth2RequestSchema,
  response: OAuth2RedirectToSchema,
})

export const getAdminOauth2AuthRequestsLogoutHandler = defineHandler({
  query: v.object({ logout_challenge: v.string() }),
  response: OAuth2LogoutRequestSchema,
})

export const putAdminOauth2AuthRequestsLogoutAcceptHandler = defineHandler({
  query: v.object({ logout_challenge: v.string() }),
  response: OAuth2RedirectToSchema,
})

export const putAdminOauth2AuthRequestsLogoutRejectHandler = defineHandler({
  query: v.object({ logout_challenge: v.string() }),
})

export const getAdminOauth2AuthSessionsConsentHandler = defineHandler({
  query: v.object({
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(500n),
      ),
      '250',
    ),
    page_token: v.optional(v.string()),
    subject: v.string(),
    login_session_id: v.optional(v.string()),
  }),
  response: OAuth2ConsentSessionsSchema,
})

export const deleteAdminOauth2AuthSessionsConsentHandler = defineHandler({
  query: v.partial(
    v.object({
      subject: v.string(),
      client: v.string(),
      consent_request_id: v.string(),
      all: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const deleteAdminOauth2AuthSessionsLoginHandler = defineHandler({
  query: v.partial(v.object({ subject: v.string(), sid: v.string() })),
})

export const postAdminOauth2IntrospectHandler = defineHandler({
  form: v.object({
    scope: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional, space separated list of required scopes. If the access token was not granted one of the\nscopes, the result of active will be false.',
        ),
      ),
    ),
    token: v.pipe(
      v.string(),
      v.description(
        'The string value of the token. For access tokens, this\nis the "access_token" value returned from the token endpoint\ndefined in OAuth 2.0. For refresh tokens, this is the "refresh_token"\nvalue returned.',
      ),
    ),
  }),
  response: IntrospectedOAuth2TokenSchema,
})

export const deleteAdminOauth2TokensHandler = defineHandler({
  query: v.object({ client_id: v.string() }),
})

export const getAdminTrustGrantsJwtBearerIssuersHandler = defineHandler({
  query: v.object({
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      '250',
    ),
    page_token: v.optional(v.string()),
    issuer: v.optional(v.string()),
  }),
  response: TrustedOAuth2JwtGrantIssuersSchema,
})

export const postAdminTrustGrantsJwtBearerIssuersHandler = defineHandler({
  json: TrustOAuth2JwtGrantIssuerSchema,
  response: TrustedOAuth2JwtGrantIssuerSchema,
})

export const getAdminTrustGrantsJwtBearerIssuersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: TrustedOAuth2JwtGrantIssuerSchema,
})

export const deleteAdminTrustGrantsJwtBearerIssuersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postCredentialsHandler = defineHandler({
  json: CreateVerifiableCredentialRequestBodySchema,
  response: VerifiableCredentialResponseSchema,
})

export const getHealthAliveHandler = defineHandler({ response: HealthStatusSchema })

export const getHealthReadyHandler = defineHandler({
  response: v.partial(v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) })),
})

export const getOauth2AuthHandler = defineHandler({})

export const postOauth2DeviceAuthHandler = defineHandler({ response: DeviceAuthorizationSchema })

export const getOauth2DeviceVerifyHandler = defineHandler({})

export const postOauth2RegisterHandler = defineHandler({
  json: OAuth2ClientSchema,
  response: OAuth2ClientSchema,
})

export const getOauth2RegisterIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: OAuth2ClientSchema,
})

export const putOauth2RegisterIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: OAuth2ClientSchema,
  response: OAuth2ClientSchema,
})

export const deleteOauth2RegisterIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postOauth2RevokeHandler = defineHandler({
  form: v.object({
    client_id: v.optional(v.string()),
    client_secret: v.optional(v.string()),
    token: v.string(),
  }),
})

export const getOauth2SessionsLogoutHandler = defineHandler({})

export const postOauth2TokenHandler = defineHandler({
  form: v.object({
    client_id: v.optional(v.string()),
    code: v.optional(v.string()),
    grant_type: v.string(),
    redirect_uri: v.optional(v.string()),
    refresh_token: v.optional(v.string()),
  }),
  response: OAuth2TokenExchangeSchema,
})

export const getUserinfoHandler = defineHandler({ response: OidcUserInfoSchema })

export const getVersionHandler = defineHandler({
  response: v.partial(
    v.object({ version: v.pipe(v.string(), v.description('The version of Ory Hydra.')) }),
  ),
})
