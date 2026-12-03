import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const VerifiableCredentialProofSchema = Schema.Struct({
  jwt: Schema.optionalKey(Schema.String),
  proof_type: Schema.optionalKey(Schema.String),
})

export type VerifiableCredentialProof = Schema.Schema.Type<typeof VerifiableCredentialProofSchema>

export const CreateVerifiableCredentialRequestBodySchema = Schema.Struct({
  format: Schema.optionalKey(Schema.String),
  proof: Schema.optionalKey(VerifiableCredentialProofSchema),
  types: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type CreateVerifiableCredentialRequestBody = Schema.Schema.Type<
  typeof CreateVerifiableCredentialRequestBodySchema
>

export const DefaultErrorSchema = Schema.Unknown.annotate({
  description:
    'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
})

export type DefaultError = Schema.Schema.Type<typeof DefaultErrorSchema>

export const NullDurationSchema = Schema.String.check(
  Schema.isPattern(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/),
).annotate({ description: 'Specify a time duration in milliseconds, seconds, minutes, hours.' })

export type NullDuration = Schema.Schema.Type<typeof NullDurationSchema>

export const JsonWebKeySchema = Schema.Struct({
  alg: Schema.String.annotate({
    description:
      'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
    jsonSchemaExamples: ['RS256'],
  }),
  crv: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P-256'] })),
  d: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'T_N8I-6He3M8a7X1vWt6TGIx4xB_GP3Mb4SsZSA4v-orvJzzRiQhLlRR81naWYxfQAYt5isDI6_C2L9bdWo4FFPjGQFvNoRX-_sBJyBI_rl-TBgsZYoUlAj3J92WmY2inbA-PwyJfsaIIDceYBC-eX-xiCu6qMqkZi3MwQAFL6bMdPEM0z4JBcwFT3VdiWAIRUuACWQwrXMq672x7fMuaIaHi7XDGgt1ith23CLfaREmJku9PQcchbt_uEY-hqrFY6ntTtS4paWWQj86xLL94S-Tf6v6xkL918PfLSOTq6XCzxvlFwzBJqApnAhbwqLjpPhgUG04EDRrqrSBc5Y1BLevn6Ip5h1AhessBp3wLkQgz_roeckt-ybvzKTjESMuagnpqLvOT7Y9veIug2MwPJZI2VjczRc1vzMs25XrFQ8DpUy-bNdp89TmvAXwctUMiJdgHloJw23Cv03gIUAkDnsTqZmkpbIf-crpgNKFmQP_EDKoe8p_PXZZgfbRri3NoEVGP7Mk6yEu8LjJhClhZaBNjuWw2-KlBfOA3g79mhfBnkInee5KO9mGR50qPk1V-MorUYNTFMZIm0kFE6eYVWFBwJHLKYhHU34DoiK1VP-svZpC2uAMFNA_UJEwM9CQ2b8qe4-5e9aywMvwcuArRkAB5mBIfOaOJao3mfukKAE',
      ],
    }),
  ),
  dp: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'G4sPXkc6Ya9y8oJW9_ILj4xuppu0lzi_H7VTkS8xj5SdX3coE0oimYwxIi2emTAue0UOa5dpgFGyBJ4c8tQ2VF402XRugKDTP8akYhFo5tAA77Qe_NmtuYZc3C3m3I24G2GvR5sSDxUyAN2zq8Lfn9EUms6rY3Ob8YeiKkTiBj0',
      ],
    }),
  ),
  dq: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        's9lAH9fggBsoFR8Oac2R_E2gw282rT2kGOAhvIllETE1efrA6huUUvMfBcMpn8lqeW6vzznYY5SSQF7pMdC_agI3nG8Ibp1BUb0JUiraRNqUfLhcQb_d9GF4Dh7e74WbRsobRonujTYN1xCaP6TO61jvWrX-L18txXw494Q_cgk',
      ],
    }),
  ),
  e: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['AQAB'] })),
  k: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['GawgguFyGrWKav7AX4VKUg'] })),
  kid: Schema.String.annotate({
    description:
      'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
    jsonSchemaExamples: ['1603dfe0af8f4596'],
  }),
  kty: Schema.String.annotate({
    description:
      'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
    jsonSchemaExamples: ['RSA'],
  }),
  n: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'vTqrxUyQPl_20aqf5kXHwDZrel-KovIp8s7ewJod2EXHl8tWlRB3_Rem34KwBfqlKQGp1nqah-51H4Jzruqe0cFP58hPEIt6WqrvnmJCXxnNuIB53iX_uUUXXHDHBeaPCSRoNJzNysjoJ30TIUsKBiirhBa7f235PXbKiHducLevV6PcKxJ5cY8zO286qJLBWSPm-OIevwqsIsSIH44Qtm9sioFikhkbLwoqwWORGAY0nl6XvVOlhADdLjBSqSAeT1FPuCDCnXwzCDR8N9IFB_IjdStFkC-rVt2K5BYfPd0c3yFp_vHR15eRd0zJ8XQ7woBC8Vnsac6Et1pKS59pX6256DPWu8UDdEOolKAPgcd_g2NpA76cAaF_jcT80j9KrEzw8Tv0nJBGesuCjPNjGs_KzdkWTUXt23Hn9QJsdc1MZuaW0iqXBepHYfYoqNelzVte117t4BwVp0kUM6we0IqyXClaZgOI8S-WDBw2_Ovdm8e5NmhYAblEVoygcX8Y46oH6bKiaCQfKCFDMcRgChme7AoE1yZZYsPbaG_3IjPrC4LBMHQw8rM9dWjJ8ImjicvZ1pAm0dx-KHCP3y5PVKrxBDf1zSOsBRkOSjB8TPODnJMz6-jd5hTtZxpZPwPoIdCanTZ3ZD6uRBpTmDwtpRGm63UQs1m5FWPwb0T2IF0',
      ],
    }),
  ),
  p: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '6NbkXwDWUhi-eR55Cgbf27FkQDDWIamOaDr0rj1q0f1fFEz1W5A_09YvG09Fiv1AO2-D8Rl8gS1Vkz2i0zCSqnyy8A025XOcRviOMK7nIxE4OH_PEsko8dtIrb3TmE2hUXvCkmzw9EsTF1LQBOGC6iusLTXepIC1x9ukCKFZQvdgtEObQ5kzd9Nhq-cdqmSeMVLoxPLd1blviVT9Vm8-y12CtYpeJHOaIDtVPLlBhJiBoPKWg3vxSm4XxIliNOefqegIlsmTIa3MpS6WWlCK3yHhat0Q-rRxDxdyiVdG_wzJvp0Iw_2wms7pe-PgNPYvUWH9JphWP5K38YqEBiJFXQ',
      ],
    }),
  ),
  q: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '0A1FmpOWR91_RAWpqreWSavNaZb9nXeKiBo0DQGBz32DbqKqQ8S4aBJmbRhJcctjCLjain-ivut477tAUMmzJwVJDDq2MZFwC9Q-4VYZmFU4HJityQuSzHYe64RjN-E_NQ02TWhG3QGW6roq6c57c99rrUsETwJJiwS8M5p15Miuz53DaOjv-uqqFAFfywN5WkxHbraBcjHtMiQuyQbQqkCFh-oanHkwYNeytsNhTu2mQmwR5DR2roZ2nPiFjC6nsdk-A7E3S3wMzYYFw7jvbWWoYWo9vB40_MY2Y0FYQSqcDzcBIcq_0tnnasf3VW4Fdx6m80RzOb2Fsnln7vKXAQ',
      ],
    }),
  ),
  qi: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'GyM_p6JrXySiz1toFgKbWV-JdI3jQ4ypu9rbMWx3rQJBfmt0FoYzgUIZEVFEcOqwemRN81zoDAaa-Bk0KWNGDjJHZDdDmFhW3AN7lI-puxk_mHZGJ11rxyR8O55XLSe3SPmRfKwZI6yU24ZxvQKFYItdldUKGzO6Ia6zTKhAVRU',
      ],
    }),
  ),
  use: Schema.String.annotate({
    description:
      'Use ("public key use") identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
    jsonSchemaExamples: ['sig'],
  }),
  x: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['f83OJ3D2xF1Bg8vub9tLe1gHMzV76e8Tus9uPHvRVEU'] }),
  ),
  x5c: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
    }),
  ),
  y: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['x_FEzRu9m36HLN_tue659LNpXW6pCyStikYjKIWI5a0'] }),
  ),
})

export type JsonWebKey = Schema.Schema.Type<typeof JsonWebKeySchema>

export const JsonWebKeySetSchema = Schema.Struct({
  keys: Schema.optionalKey(
    Schema.Array(JsonWebKeySchema).annotate({
      description:
        'List of JSON Web Keys\n\nThe value of the "keys" parameter is an array of JSON Web Key (JWK)\nvalues. By default, the order of the JWK values within the array does\nnot imply an order of preference among them, although applications\nof JWK Sets can choose to assign a meaning to the order for their\npurposes, if desired.',
    }),
  ),
}).annotate({ description: 'JSON Web Key Set' })

export type JsonWebKeySet = Schema.Schema.Type<typeof JsonWebKeySetSchema>

export const JSONRawMessageSchema = Schema.Unknown

export type JSONRawMessage = Schema.Schema.Type<typeof JSONRawMessageSchema>

export const OAuth2ClientSchema = Schema.Struct({
  access_token_strategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Access Token Strategy\n\nAccessTokenStrategy is the strategy used to generate access tokens.\nValid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.com/docs/oauth2-oidc/jwt-access-token\nSetting the strategy here overrides the global setting in `strategies.access_token`.',
    }),
  ),
  allowed_cors_origins: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "OAuth 2.0 Client Allowed CORS Origins\n\nOne or more URLs (scheme://host[:port]) which are allowed to make CORS requests\nto the /oauth/token endpoint. If this array is empty, the server's CORS origin configuration (`CORS_ALLOWED_ORIGINS`)\nwill be used instead. If this array is set, the allowed origins are appended to the server's CORS origin configuration.\nBe aware that environment variable `CORS_ENABLED` MUST be set to `true` for this to work.",
    }),
  ),
  audience: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OAuth 2.0 Client Audience\n\nAn allow-list defining the audiences this client is allowed to request tokens for. An audience limits\nthe applicability of an OAuth 2.0 Access Token to, for example, certain API endpoints. The value is a list\nof URLs. URLs MUST NOT contain whitespaces.',
      jsonSchemaExamples: ['https://mydomain.com/api/users, https://mydomain.com/api/posts'],
    }),
  ),
  authorization_code_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
  authorization_code_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
  authorization_code_grant_refresh_token_lifespan: Schema.optionalKey(NullDurationSchema),
  backchannel_logout_session_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout\nToken to identify the RP session with the OP when the backchannel_logout_uri is used.\nIf omitted, the default value is false.',
    }),
  ),
  backchannel_logout_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Back-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
    }),
  ),
  client_credentials_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client ID\n\nThe ID is immutable. If no ID is provided, a UUID4 will be generated.',
    }),
  ),
  client_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client Name\n\nThe human-readable name of the client to be presented to the\nend-user during authorization.',
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client Secret\n\nThe secret will be included in the create request as cleartext, and then\nnever again. The secret is kept in hashed format and is not recoverable once lost.',
    }),
  ),
  client_secret_expires_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'OAuth 2.0 Client Secret Expires At\n\nThe field is currently not supported and its value is always 0.',
      }),
  ),
  client_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client URI\n\nClientURI is a URL string of a web page providing information about the client.\nIf present, the server SHOULD display this URL to the end-user in\na clickable fashion.',
    }),
  ),
  contacts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OAuth 2.0 Client Contact\n\nAn array of strings representing ways to contact people responsible\nfor this client, typically email addresses.',
      jsonSchemaExamples: ['help@example.org'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "OAuth 2.0 Client Creation Date\n\nCreatedAt returns the timestamp of the client's creation.",
    }),
  ),
  device_authorization_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
  device_authorization_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
  device_authorization_grant_refresh_token_lifespan: Schema.optionalKey(NullDurationSchema),
  frontchannel_logout_session_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be\nincluded to identify the RP session with the OP when the frontchannel_logout_uri is used.\nIf omitted, the default value is false.',
    }),
  ),
  frontchannel_logout_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Front-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query\nparameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the\nrequest and to determine which of the potentially multiple sessions is to be logged out; if either is\nincluded, both MUST be.',
    }),
  ),
  grant_types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OAuth 2.0 Client Grant Types\n\nAn array of OAuth 2.0 grant types the client is allowed to use. Can be one\nof:\n\nClient Credentials Grant: `client_credentials`\nAuthorization Code Grant: `authorization_code`\nOpenID Connect Implicit Grant (deprecated!): `implicit`\nRefresh Token Grant: `refresh_token`\nOAuth 2.0 Token Exchange: `urn:ietf:params:oauth:grant-type:jwt-bearer`\nOAuth 2.0 Device Code Grant: `urn:ietf:params:oauth:grant-type:device_code`',
    }),
  ),
  implicit_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
  implicit_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
  jwks: Schema.optionalKey(JsonWebKeySetSchema),
  jwks_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "OAuth 2.0 Client JSON Web Key Set URL\n\nURL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains\nthe signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the\nClient's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing\nand encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced\nJWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both\nsignatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used\nto provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST\nmatch those in the certificate.",
    }),
  ),
  jwt_bearer_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
  logo_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: "OAuth 2.0 Client Logo URI\n\nA URL string referencing the client's logo.",
    }),
  ),
  metadata: Schema.optionalKey(JSONRawMessageSchema),
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client Owner\n\nOwner is a string identifying the owner of the OAuth 2.0 Client.',
    }),
  ),
  policy_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client Policy URI\n\nPolicyURI is a URL string that points to a human-readable privacy policy document\nthat describes how the deployment organization collects, uses,\nretains, and discloses personal data.',
    }),
  ),
  post_logout_redirect_uris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Allowed Post-Redirect Logout URIs\n\nArray of URLs supplied by the RP to which it MAY request that the End-User's User Agent be redirected using the\npost_logout_redirect_uri parameter after a logout has been performed.",
    }),
  ),
  redirect_uris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OAuth 2.0 Client Redirect URIs\n\nRedirectURIs is an array of allowed redirect urls for the client.',
      jsonSchemaExamples: ['http://mydomain/oauth/callback'],
    }),
  ),
  refresh_token_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
  refresh_token_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
  refresh_token_grant_refresh_token_lifespan: Schema.optionalKey(NullDurationSchema),
  registration_access_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Dynamic Client Registration Access Token\n\nRegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client\nusing Dynamic Client Registration.',
    }),
  ),
  registration_client_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Dynamic Client Registration URL\n\nRegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
    }),
  ),
  request_object_signing_alg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Request Object Signing Algorithm\n\nJWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects\nfrom this Client MUST be rejected, if not signed with this algorithm.',
    }),
  ),
  request_uris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OpenID Connect Request URIs\n\nArray of request_uri values that are pre-registered by the RP for use at the OP. Servers MAY cache the\ncontents of the files referenced by these URIs and not retrieve them at the time they are used in a request.\nOPs can require that request_uri values used be pre-registered with the require_request_uri_registration\ndiscovery parameter.',
    }),
  ),
  response_types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OAuth 2.0 Client Response Types\n\nAn array of the OAuth 2.0 response type strings that the client can\nuse at the authorization endpoint. Possible values are:\n\n`code` for Authorization Code Grant.\n`token` or `id_token` or `token id_token` for OpenID Connect Implicit Grant (not recommended).\n`code token` or `code id_token` or `code token id_token` for OpenID Connect Hybrid Flow (not recommended).',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client Scope\n\nScope is a string containing a space-separated list of scope values (as\ndescribed in Section 3.3 of OAuth 2.0 [RFC6749]) that the client\ncan use when requesting access tokens.',
      jsonSchemaExamples: ['scope1 scope-2 scope.3 scope:4'],
    }),
  ),
  sector_identifier_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Sector Identifier URI\n\nURL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a\nfile with a single JSON array of redirect_uri values.',
    }),
  ),
  skip_consent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'SkipConsent skips the consent screen for this client. This field can only\nbe set from the admin API.',
    }),
  ),
  skip_logout_consent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'SkipLogoutConsent skips the logout consent screen for this client. This field can only\nbe set from the admin API.',
    }),
  ),
  subject_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Subject Type\n\nThe `subject_types_supported` Discovery parameter contains a\nlist of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
    }),
  ),
  token_endpoint_auth_method: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('client_secret_basic')),
  ).annotate({
    description:
      'OAuth 2.0 Token Endpoint Authentication Method\n\nRequested Client Authentication method for the Token Endpoint. The options are:\n\n`client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header.\n`client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body.\n`private_key_jwt`: Use JSON Web Tokens to authenticate the client.\n`none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
  }),
  token_endpoint_auth_signing_alg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Token Endpoint Signing Algorithm\n\nRequested Client Authentication signing algorithm for the Token Endpoint.',
    }),
  ),
  tos_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client Terms of Service URI\n\nA URL string pointing to a human-readable terms of service\ndocument for the client that describes a contractual relationship\nbetween the end-user and the client that the end-user accepts when\nauthorizing the client.',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'OAuth 2.0 Client Last Update Date\n\nUpdatedAt returns the timestamp of the last update.',
    }),
  ),
  userinfo_signed_response_alg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Request Userinfo Signed Response Algorithm\n\nJWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT\n[JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims\nas a UTF-8 encoded JSON object using the application/json content-type.',
    }),
  ),
}).annotate({
  description:
    'OAuth 2.0 Clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
})

export type OAuth2Client = Schema.Schema.Type<typeof OAuth2ClientSchema>

export const NullTime2Schema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type NullTime2 = Schema.Schema.Type<typeof NullTime2Schema>

export const DeviceUserAuthRequestSchema = Schema.Struct({
  challenge: Schema.String.annotate({
    description:
      'ID is the identifier ("device challenge") of the device grant request. It is used to\nidentify the session.',
  }),
  client: Schema.optionalKey(OAuth2ClientSchema),
  handled_at: Schema.optionalKey(NullTime2Schema),
  request_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RequestURL is the original Device Authorization URL requested.',
    }),
  ),
  requested_access_token_audience: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
    }),
  ),
  requested_scope: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
    }),
  ),
})

export type DeviceUserAuthRequest = Schema.Schema.Type<typeof DeviceUserAuthRequestSchema>

export const NullBoolSchema = Schema.NullOr(Schema.Boolean)

export type NullBool = Schema.Schema.Type<typeof NullBoolSchema>

export const NullIntSchema = Schema.NullOr(Schema.Number.check(Schema.isInt()))

export type NullInt = Schema.Schema.Type<typeof NullIntSchema>

export const NullStringSchema = Schema.NullOr(Schema.String)

export type NullString = Schema.Schema.Type<typeof NullStringSchema>

export const NullTimeSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)

export type NullTime = Schema.Schema.Type<typeof NullTimeSchema>

export const NullUUIDSchema = Schema.NullOr(Schema.String)

export type NullUUID = Schema.Schema.Type<typeof NullUUIDSchema>

export const RFC6749ErrorJsonSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
  error_debug: Schema.optionalKey(Schema.String),
  error_description: Schema.optionalKey(Schema.String),
  error_hint: Schema.optionalKey(Schema.String),
  status_code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type RFC6749ErrorJson = Schema.Schema.Type<typeof RFC6749ErrorJsonSchema>

export const TimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Time = Schema.Schema.Type<typeof TimeSchema>

export const UUIDSchema = Schema.String

export type UUID = Schema.Schema.Type<typeof UUIDSchema>

export const AcceptDeviceUserCodeRequestSchema = Schema.Struct({
  user_code: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Contains information on an device verification' })

export type AcceptDeviceUserCodeRequest = Schema.Schema.Type<
  typeof AcceptDeviceUserCodeRequestSchema
>

export const AcceptOAuth2ConsentRequestSessionSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'AccessToken sets session data for the access and refresh token, as well as any future tokens issued by the\nrefresh grant. Keep in mind that this data will be available to anyone performing OAuth 2.0 Challenge Introspection.\nIf only your services can perform OAuth 2.0 Challenge Introspection, this is usually fine. But if third parties\ncan access that endpoint as well, sensitive data from the session might be exposed to them. Use with care!',
    }),
  ),
  id_token: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "IDToken sets session data for the OpenID Connect ID token. Keep in mind that the session'id payloads are readable\nby anyone that has access to the ID Challenge. Use with care!",
    }),
  ),
})

export type AcceptOAuth2ConsentRequestSession = Schema.Schema.Type<
  typeof AcceptOAuth2ConsentRequestSessionSchema
>

export const AcceptOAuth2ConsentRequestSchema = Schema.Struct({
  context: Schema.optionalKey(JSONRawMessageSchema),
  grant_access_token_audience: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'GrantedAudience sets the audience the user authorized the client to use. Should be a subset of `requested_access_token_audience`.',
    }),
  ),
  grant_scope: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'GrantScope sets the scope the user authorized the client to use. Should be a subset of `requested_scope`.',
    }),
  ),
  remember: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Remember, if set to true, tells ORY Hydra to remember this consent authorization and reuse it if the same\nclient asks the same user for the same, or a subset of, scope.',
    }),
  ),
  remember_for: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'RememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
      }),
  ),
  session: Schema.optionalKey(AcceptOAuth2ConsentRequestSessionSchema),
})

export type AcceptOAuth2ConsentRequest = Schema.Schema.Type<typeof AcceptOAuth2ConsentRequestSchema>

export const AcceptOAuth2LoginRequestSchema = Schema.Struct({
  acr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ACR sets the Authentication AuthorizationContext Class Reference value for this authentication session. You can use it\nto express that, for example, a user authenticated using two-factor authentication.',
    }),
  ),
  amr: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'AMR sets the Authentication Methods References value for this\nauthentication session. You can use it to specify the method a user used to\nauthenticate. For example, if the acr indicates a user used two-factor\nauthentication, the amr can express they used a software-secured key.',
    }),
  ),
  context: Schema.optionalKey(JSONRawMessageSchema),
  extend_session_lifespan: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Extend OAuth2 authentication session lifespan\n\nIf set to `true`, the OAuth2 authentication cookie lifespan is extended. This is for example useful if you want the user to be able to use `prompt=none` continuously.\n\nThis value can only be set to `true` if the user has an authentication, which is the case if the `skip` value is `true`.',
    }),
  ),
  force_subject_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ForceSubjectIdentifier forces the "pairwise" user ID of the end-user that authenticated. The "pairwise" user ID refers to the\n(Pairwise Identifier Algorithm)[http://openid.net/specs/openid-connect-core-1_0.html#PairwiseAlg] of the OpenID\nConnect specification. It allows you to set an obfuscated subject ("user") identifier that is unique to the client.\n\nPlease note that this changes the user ID on endpoint /userinfo and sub claim of the ID Token. It does not change the\nsub claim in the OAuth 2.0 Introspection.\n\nPer default, ORY Hydra handles this value with its own algorithm. In case you want to set this yourself\nyou can use this field. Please note that setting this field has no effect if `pairwise` is not configured in\nORY Hydra or the OAuth 2.0 Client does not expect a pairwise identifier (set via `subject_type` key in the client\'s\nconfiguration).\n\nPlease also be aware that ORY Hydra is unable to properly compute this value during authentication. This implies\nthat you have to compute this value on every authentication process (probably depending on the client ID or some\nother unique value).\n\nIf you fail to compute the proper value, then authentication processes which have id_token_hint set might fail.',
    }),
  ),
  identity_provider_session_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IdentityProviderSessionID is the session ID of the end-user that authenticated.\nIf specified, we will use this value to propagate the logout.',
    }),
  ),
  remember: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Remember, if set to true, tells Ory Hydra to remember this user by telling the user agent (browser) to store\na cookie with authentication data. If the same user performs another OAuth 2.0 Authorization Request, they\nwill not be asked to log in again.',
    }),
  ),
  remember_for: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'RememberFor sets how long the authentication should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered for the duration of the browser session (using a session cookie).',
      }),
  ),
  subject: Schema.String.annotate({
    description: 'Subject is the user ID of the end-user that authenticated.',
  }),
})

export type AcceptOAuth2LoginRequest = Schema.Schema.Type<typeof AcceptOAuth2LoginRequestSchema>

export const CreateJsonWebKeySetSchema = Schema.Struct({
  alg: Schema.String.annotate({
    description:
      'JSON Web Key Algorithm\n\nThe algorithm to be used for creating the key. Supports `RS256`, `ES256`, `ES512`, `HS512`, and `HS256`.',
  }),
  kid: Schema.String.annotate({
    description: 'JSON Web Key ID\n\nThe Key ID of the key to be created.',
  }),
  use: Schema.String.annotate({
    description:
      'JSON Web Key Use\n\nThe "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Valid values are "enc" and "sig".',
  }),
}).annotate({ description: 'Create JSON Web Key Set Request Body' })

export type CreateJsonWebKeySet = Schema.Schema.Type<typeof CreateJsonWebKeySetSchema>

export const CredentialSupportedDraft00Schema = Schema.Struct({
  cryptographic_binding_methods_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OpenID Connect Verifiable Credentials Cryptographic Binding Methods Supported\n\nContains a list of cryptographic binding methods supported for signing the proof.',
    }),
  ),
  cryptographic_suites_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OpenID Connect Verifiable Credentials Cryptographic Suites Supported\n\nContains a list of cryptographic suites methods supported for signing the proof.',
    }),
  ),
  format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Verifiable Credentials Format\n\nContains the format that is supported by this authorization server.',
    }),
  ),
  types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OpenID Connect Verifiable Credentials Types\n\nContains the types of verifiable credentials supported.',
    }),
  ),
}).annotate({ description: 'Includes information about the supported verifiable credentials.' })

export type CredentialSupportedDraft00 = Schema.Schema.Type<typeof CredentialSupportedDraft00Schema>

export const DeviceAuthorizationSchema = Schema.Struct({
  device_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The device verification code.',
      jsonSchemaExamples: ['ory_dc_smldfksmdfkl.mslkmlkmlk'],
    }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The lifetime in seconds of the "device_code" and "user_code".',
        jsonSchemaExamples: [16830],
      }),
  ),
  interval: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The minimum amount of time in seconds that the client\nSHOULD wait between polling requests to the token endpoint.  If no\nvalue is provided, clients MUST use 5 as the default.',
        jsonSchemaExamples: [5],
      }),
  ),
  user_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end-user verification code.',
      jsonSchemaExamples: ['AAAAAA'],
    }),
  ),
  verification_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end-user verification URI on the authorization\nserver.  The URI should be short and easy to remember as end users\nwill be asked to manually type it into their user agent.',
      jsonSchemaExamples: ['https://auth.ory.sh/tv'],
    }),
  ),
  verification_uri_complete: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A verification URI that includes the "user_code" (or\nother information with the same function as the "user_code"),\nwhich is designed for non-textual transmission.',
      jsonSchemaExamples: ['https://auth.ory.sh/tv?user_code=AAAAAA'],
    }),
  ),
}).annotate({ description: "# Ory's OAuth 2.0 Device Authorization API" })

export type DeviceAuthorization = Schema.Schema.Type<typeof DeviceAuthorizationSchema>

export const ErrorOAuth2Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'Error' })),
  error_debug: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Debug Information\n\nOnly available in dev mode.',
    }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error Description' }),
  ),
  error_hint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Hint\n\nHelps the user identify the error cause.',
      jsonSchemaExamples: ['The redirect URL is not allowed.'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'HTTP Status Code', jsonSchemaExamples: [401] }),
  ),
}).annotate({ description: 'Error' })

export type ErrorOAuth2 = Schema.Schema.Type<typeof ErrorOAuth2Schema>

export const GenericErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The status code', jsonSchemaExamples: [404] }),
  ),
  debug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
      jsonSchemaExamples: ['SQL field "foo" is not a bool.'],
    }),
  ),
  details: Schema.optionalKey(Schema.Unknown.annotate({ description: 'Further error details' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The error ID\n\nUseful when trying to identify various errors in application logic.',
    }),
  ),
  message: Schema.String.annotate({
    description: "Error message\n\nThe error's message.",
    jsonSchemaExamples: ['The resource could not be found'],
  }),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable reason for the error',
      jsonSchemaExamples: ['User with ID 1234 does not exist.'],
    }),
  ),
  request: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
      jsonSchemaExamples: ['d7ef54b1-ec15-46e6-bccb-524b82c035e6'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status description',
      jsonSchemaExamples: ['Not Found'],
    }),
  ),
})

export type GenericError = Schema.Schema.Type<typeof GenericErrorSchema>

export const HealthNotReadyStatusSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Errors contains a list of errors that caused the not ready status.',
    }),
  ),
})

export type HealthNotReadyStatus = Schema.Schema.Type<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status always contains "ok".' }),
  ),
})

export type HealthStatus = Schema.Schema.Type<typeof HealthStatusSchema>

export const IntrospectedOAuth2TokenSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description:
      'Active is a boolean indicator of whether or not the presented token\nis currently active.  The specifics of a token\'s "active" state\nwill vary depending on the implementation of the authorization\nserver and the information it keeps about its tokens, but a "true"\nvalue return for the "active" property will generally indicate\nthat a given token has been issued by this authorization server,\nhas not been revoked by the resource owner, and is within its\ngiven time window of validity (e.g., after its issuance time and\nbefore its expiration time).',
  }),
  aud: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Audience contains a list of the token's intended audiences.",
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID is a client identifier for the OAuth 2.0 client that\nrequested this token.',
    }),
  ),
  exp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Expires at is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token will expire.',
      }),
  ),
  ext: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Extra is arbitrary data set by the session.',
    }),
  ),
  iat: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Issued at is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token was\noriginally issued.',
      }),
  ),
  iss: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IssuerURL is a string representing the issuer of this token',
    }),
  ),
  nbf: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'NotBefore is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token is not to be\nused before.',
      }),
  ),
  obfuscated_subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ObfuscatedSubject is set when the subject identifier algorithm was set to "pairwise" during authorization.\nIt is the `sub` value of the ID Token that was issued.',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Scope is a JSON string containing a space-separated list of\nscopes associated with this token.',
    }),
  ),
  sub: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subject of the token, as defined in JWT [RFC7519].\nUsually a machine-readable identifier of the resource owner who\nauthorized this token.',
    }),
  ),
  token_type: Schema.optionalKey(
    Schema.String.annotate({
      description: "TokenType is the introspected token's type, typically `Bearer`.",
    }),
  ),
  token_use: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "TokenUse is the introspected token's use, for example `access_token` or `refresh_token`.",
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Username is a human-readable identifier for the resource owner who\nauthorized this token.',
    }),
  ),
}).annotate({
  description:
    "Introspection contains an access token's session data as specified by\n[IETF RFC 7662](https://tools.ietf.org/html/rfc7662)",
})

export type IntrospectedOAuth2Token = Schema.Schema.Type<typeof IntrospectedOAuth2TokenSchema>

export const JsonPatchSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field is used together with operation "move" and uses JSON Pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
      jsonSchemaExamples: ['/name'],
    }),
  ),
  op: Schema.String.annotate({
    description:
      'The operation to be performed. One of "add", "remove", "replace", "move", "copy", or "test".',
    jsonSchemaExamples: ['replace'],
  }),
  path: Schema.String.annotate({
    description:
      'The path to the target path. Uses JSON pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
    jsonSchemaExamples: ['/name'],
  }),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The value to be used within the operations.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
      jsonSchemaExamples: ['foobar'],
    }),
  ),
}).annotate({ description: 'A JSONPatch document as defined by RFC 6902' })

export type JsonPatch = Schema.Schema.Type<typeof JsonPatchSchema>

export const JsonPatchDocumentSchema = Schema.Array(JsonPatchSchema).annotate({
  description: 'A JSONPatchDocument request',
})

export type JsonPatchDocument = Schema.Schema.Type<typeof JsonPatchDocumentSchema>

export const KeysetPaginationRequestParametersSchema = Schema.Struct({
  page_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(1000n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(250n)))
    .annotate({
      description:
        'Items per Page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    }),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    }),
  ),
}).annotate({
  description:
    'For details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
})

export type KeysetPaginationRequestParameters = Schema.Schema.Type<
  typeof KeysetPaginationRequestParametersSchema
>

export const KeysetPaginationResponseHeadersSchema = Schema.Struct({
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Link HTTP Header\n\nThe `Link` header contains a comma-delimited list of links to the following pages:\n\nfirst: The first page of results.\nnext: The next page of results.\n\nPages are omitted if they do not exist. For example, if there is no next page, the `next` link is omitted. Examples:\n\n</admin/sessions?page_size=250&page_token={last_item_uuid}; rel="first",/admin/sessions?page_size=250&page_token=>; rel="next"',
    }),
  ),
}).annotate({
  description:
    'The `Link` HTTP header contains multiple links (`first`, `next`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/sessions?page_size=250&page_token=>; rel="first"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
})

export type KeysetPaginationResponseHeaders = Schema.Schema.Type<
  typeof KeysetPaginationResponseHeadersSchema
>

export const NullInt64Schema = Schema.NullOr(Schema.Number.check(Schema.isInt()))

export type NullInt64 = Schema.Schema.Type<typeof NullInt64Schema>

export const OAuth2ClientTokenLifespansSchema = Schema.Struct({
  authorization_code_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
  authorization_code_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
  authorization_code_grant_refresh_token_lifespan: Schema.optionalKey(NullDurationSchema),
  client_credentials_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
  device_authorization_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
  device_authorization_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
  device_authorization_grant_refresh_token_lifespan: Schema.optionalKey(NullDurationSchema),
  implicit_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
  implicit_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
  jwt_bearer_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
  refresh_token_grant_access_token_lifespan: Schema.optionalKey(NullDurationSchema),
  refresh_token_grant_id_token_lifespan: Schema.optionalKey(NullDurationSchema),
  refresh_token_grant_refresh_token_lifespan: Schema.optionalKey(NullDurationSchema),
}).annotate({ description: 'Lifespans of different token types issued for this OAuth 2.0 Client.' })

export type OAuth2ClientTokenLifespans = Schema.Schema.Type<typeof OAuth2ClientTokenLifespansSchema>

export const OAuth2ConsentRequestOpenIDConnectContextSchema = Schema.Struct({
  acr_values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'ACRValues is the Authentication AuthorizationContext Class Reference requested in the OAuth 2.0 Authorization request.\nIt is a parameter defined by OpenID Connect and expresses which level of authentication (e.g. 2FA) is required.\n\nOpenID Connect defines it as follows:\n> Requested Authentication AuthorizationContext Class Reference values. Space-separated string that specifies the acr values\nthat the Authorization Server is being requested to use for processing this Authentication Request, with the\nvalues appearing in order of preference. The Authentication AuthorizationContext Class satisfied by the authentication\nperformed is returned as the acr Claim Value, as specified in Section 2. The acr Claim is requested as a\nVoluntary Claim by this parameter.',
    }),
  ),
  display: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display is a string value that specifies how the Authorization Server displays the authentication and consent user interface pages to the End-User.\nThe defined values are:\npage: The Authorization Server SHOULD display the authentication and consent UI consistent with a full User Agent page view. If the display parameter is not specified, this is the default display mode.\npopup: The Authorization Server SHOULD display the authentication and consent UI consistent with a popup User Agent window. The popup User Agent window should be of an appropriate size for a login-focused dialog and should not obscure the entire window that it is popping up over.\ntouch: The Authorization Server SHOULD display the authentication and consent UI consistent with a device that leverages a touch interface.\nwap: The Authorization Server SHOULD display the authentication and consent UI consistent with a "feature phone" type display.\n\nThe Authorization Server MAY also attempt to detect the capabilities of the User Agent and present an appropriate display.',
    }),
  ),
  id_token_hint_claims: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "IDTokenHintClaims are the claims of the ID Token previously issued by the Authorization Server being passed as a hint about the\nEnd-User's current or past authenticated session with the Client.",
    }),
  ),
  login_hint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'LoginHint hints about the login identifier the End-User might use to log in (if necessary).\nThis hint can be used by an RP if it first asks the End-User for their e-mail address (or other identifier)\nand then wants to pass that value as a hint to the discovered authorization service. This value MAY also be a\nphone number in the format specified for the phone_number Claim. The use of this parameter is optional.',
    }),
  ),
  ui_locales: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'UILocales is the End-User\'id preferred languages and scripts for the user interface, represented as a\nspace-separated list of BCP47 [RFC5646] language tag values, ordered by preference. For instance, the value\n"fr-CA fr en" represents a preference for French as spoken in Canada, then French (without a region designation),\nfollowed by English (without a region designation). An error SHOULD NOT result if some or all of the requested\nlocales are not supported by the OpenID Provider.',
    }),
  ),
})

export type OAuth2ConsentRequestOpenIDConnectContext = Schema.Schema.Type<
  typeof OAuth2ConsentRequestOpenIDConnectContextSchema
>

export const OAuth2ConsentRequestSchema = Schema.Struct({
  acr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ACR represents the Authentication AuthorizationContext Class Reference value for this authentication session. You can use it\nto express that, for example, a user authenticated using two factor authentication.',
    }),
  ),
  amr: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'AMR is the Authentication Methods References value for this\nauthentication session. You can use it to specify the method a user used to\nauthenticate. For example, if the acr indicates a user used two factor\nauthentication, the amr can express they used a software-secured key.',
    }),
  ),
  challenge: Schema.String.annotate({
    description: 'Challenge is used to retrieve/accept/deny the consent request.',
  }),
  client: Schema.optionalKey(OAuth2ClientSchema),
  consent_request_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ConsentRequestID is the ID of the consent request.' }),
  ),
  context: Schema.optionalKey(JSONRawMessageSchema),
  login_challenge: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'LoginChallenge is the login challenge this consent challenge belongs to. It can be used to associate\na login and consent request in the login & consent app.',
    }),
  ),
  login_session_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'LoginSessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag)\nthis ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false)\nthis will be a new random value. This value is used as the "sid" parameter in the ID Token and in OIDC Front-/Back-\nchannel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
    }),
  ),
  oidc_context: Schema.optionalKey(OAuth2ConsentRequestOpenIDConnectContextSchema),
  request_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which\ninitiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but\nmight come in handy if you want to deal with additional request parameters.',
    }),
  ),
  requested_access_token_audience: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
    }),
  ),
  requested_scope: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
    }),
  ),
  skip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Skip, if true, implies that the client has requested the same scopes from the same user previously.\nIf true, you must not ask the user to grant the requested scopes. You must however either allow or deny the\nconsent request using the usual API call.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope\nrequested by the OAuth 2.0 client.',
    }),
  ),
})

export type OAuth2ConsentRequest = Schema.Schema.Type<typeof OAuth2ConsentRequestSchema>

export const OAuth2ConsentSessionSchema = Schema.Struct({
  consent_request: Schema.optionalKey(OAuth2ConsentRequestSchema),
  consent_request_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ConsentRequestID is the identifier of the consent request that initiated this consent session.',
    }),
  ),
  context: Schema.optionalKey(JSONRawMessageSchema),
  grant_access_token_audience: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Audience Granted\n\nGrantedAudience sets the audience the user authorized the client to use. Should be a subset of `requested_access_token_audience`.',
    }),
  ),
  grant_scope: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Scope Granted\n\nGrantScope sets the scope the user authorized the client to use. Should be a subset of `requested_scope`.',
    }),
  ),
  handled_at: Schema.optionalKey(NullTime2Schema),
  remember: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Remember Consent\n\nRemember, if set to true, tells ORY Hydra to remember this consent authorization and reuse it if the same\nclient asks the same user for the same, or a subset of, scope.',
    }),
  ),
  remember_for: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Remember Consent For\n\nRememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
      }),
  ),
  session: Schema.optionalKey(AcceptOAuth2ConsentRequestSessionSchema),
}).annotate({ description: 'A completed OAuth 2.0 Consent Session.' })

export type OAuth2ConsentSession = Schema.Schema.Type<typeof OAuth2ConsentSessionSchema>

export const OAuth2ConsentSessionsSchema = Schema.Array(OAuth2ConsentSessionSchema).annotate({
  description: 'List of OAuth 2.0 Consent Sessions',
})

export type OAuth2ConsentSessions = Schema.Schema.Type<typeof OAuth2ConsentSessionsSchema>

export const OAuth2LoginRequestSchema = Schema.Struct({
  challenge: Schema.String.annotate({ description: 'ID is the identifier of the login request.' }),
  client: OAuth2ClientSchema,
  oidc_context: Schema.optionalKey(OAuth2ConsentRequestOpenIDConnectContextSchema),
  request_url: Schema.String.annotate({
    description:
      'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which\ninitiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but\nmight come in handy if you want to deal with additional request parameters.',
  }),
  requested_access_token_audience: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
    }),
  ),
  requested_scope: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
    }),
  ),
  session_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag)\nthis ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false)\nthis will be a new random value. This value is used as the "sid" parameter in the ID Token and in OIDC Front-/Back-\nchannel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
    }),
  ),
  skip: Schema.Boolean.annotate({
    description:
      'Skip, if true, implies that the client has requested the same scopes from the same user previously.\nIf true, you can skip asking the user to grant the requested scopes, and simply forward the user to the redirect URL.\n\nThis feature allows you to update / set session information.',
  }),
  subject: Schema.String.annotate({
    description:
      'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope\nrequested by the OAuth 2.0 client. If this value is set and `skip` is true, you MUST include this subject type\nwhen accepting the login request, or the request will fail.',
  }),
})

export type OAuth2LoginRequest = Schema.Schema.Type<typeof OAuth2LoginRequestSchema>

export const OAuth2LogoutRequestSchema = Schema.Struct({
  challenge: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Challenge is used to retrieve/accept/deny the logout request.',
    }),
  ),
  client: Schema.optionalKey(OAuth2ClientSchema),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  request_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'RequestURL is the original Logout URL requested.' }),
  ),
  requested_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  rp_initiated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'RPInitiated is set to true if the request was initiated by a Relying Party (RP), also known as an OAuth 2.0 Client.',
    }),
  ),
  sid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SessionID is the login session ID that was requested to log out.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Subject is the user for whom the logout was requested.',
    }),
  ),
})

export type OAuth2LogoutRequest = Schema.Schema.Type<typeof OAuth2LogoutRequestSchema>

export const OAuth2RedirectToSchema = Schema.Struct({
  redirect_to: Schema.String.annotate({
    description:
      "RedirectURL is the URL which you should redirect the user's browser to once the authentication process is completed.",
  }),
}).annotate({
  description: 'Contains a redirect URL used to complete a login, consent, or logout request.',
})

export type OAuth2RedirectTo = Schema.Schema.Type<typeof OAuth2RedirectToSchema>

export const OAuth2TokenExchangeSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The access token issued by the authorization server.' }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The lifetime in seconds of the access token. For\nexample, the value "3600" denotes that the access token will\nexpire in one hour from the time the response was generated.',
      }),
  ),
  id_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'To retrieve a refresh token request the id_token scope.',
    }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The refresh token, which can be used to obtain new\naccess tokens. To retrieve it add the scope "offline" to your access token request.',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({ description: 'The scope of the access token' }),
  ),
  token_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the token issued' }),
  ),
}).annotate({ description: 'OAuth2 Token Exchange Result' })

export type OAuth2TokenExchange = Schema.Schema.Type<typeof OAuth2TokenExchangeSchema>

export const OidcConfigurationSchema = Schema.Struct({
  authorization_endpoint: Schema.String.annotate({
    description: 'OAuth 2.0 Authorization Endpoint URL',
    jsonSchemaExamples: ['https://playground.ory.sh/ory-hydra/public/oauth2/auth'],
  }),
  backchannel_logout_session_supported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the OP can pass a sid (session ID) Claim in the Logout Token to identify the RP\nsession with the OP. If supported, the sid Claim is also included in ID Tokens issued by the OP',
    }),
  ),
  backchannel_logout_supported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OpenID Connect Back-Channel Logout Supported\n\nBoolean value specifying whether the OP supports back-channel logout, with true indicating support.',
    }),
  ),
  claims_parameter_supported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OpenID Connect Claims Parameter Parameter Supported\n\nBoolean value specifying whether the OP supports use of the claims parameter, with true indicating support.',
    }),
  ),
  claims_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OpenID Connect Supported Claims\n\nJSON array containing a list of the Claim Names of the Claims that the OpenID Provider MAY be able to supply\nvalues for. Note that for privacy or other reasons, this might not be an exhaustive list.',
    }),
  ),
  code_challenge_methods_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OAuth 2.0 PKCE Supported Code Challenge Methods\n\nJSON array containing a list of Proof Key for Code Exchange (PKCE) [RFC7636] code challenge methods supported\nby this authorization server.',
    }),
  ),
  credentials_endpoint_draft_00: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Verifiable Credentials Endpoint\n\nContains the URL of the Verifiable Credentials Endpoint.',
    }),
  ),
  credentials_supported_draft_00: Schema.optionalKey(
    Schema.Array(CredentialSupportedDraft00Schema).annotate({
      description:
        'OpenID Connect Verifiable Credentials Supported\n\nJSON array containing a list of the Verifiable Credentials supported by this authorization server.',
    }),
  ),
  device_authorization_endpoint: Schema.String.annotate({
    description: 'OAuth 2.0 Device Authorization Endpoint URL',
    jsonSchemaExamples: ['https://playground.ory.sh/ory-hydra/public/oauth2/device/oauth'],
  }),
  end_session_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect End-Session Endpoint\n\nURL at the OP to which an RP can perform a redirect to request that the End-User be logged out at the OP.',
    }),
  ),
  frontchannel_logout_session_supported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the OP can pass iss (issuer) and sid (session ID) query parameters to identify\nthe RP session with the OP when the frontchannel_logout_uri is used. If supported, the sid Claim is also\nincluded in ID Tokens issued by the OP.',
    }),
  ),
  frontchannel_logout_supported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OpenID Connect Front-Channel Logout Supported\n\nBoolean value specifying whether the OP supports HTTP-based logout, with true indicating support.',
    }),
  ),
  grant_types_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OAuth 2.0 Supported Grant Types\n\nJSON array containing a list of the OAuth 2.0 Grant Type values that this OP supports.',
    }),
  ),
  id_token_signed_response_alg: Schema.Array(Schema.String).annotate({
    description:
      'OpenID Connect Default ID Token Signing Algorithms\n\nAlgorithm used to sign OpenID Connect ID Tokens.',
  }),
  id_token_signing_alg_values_supported: Schema.Array(Schema.String).annotate({
    description:
      'OpenID Connect Supported ID Token Signing Algorithms\n\nJSON array containing a list of the JWS signing algorithms (alg values) supported by the OP for the ID Token\nto encode the Claims in a JWT.',
  }),
  issuer: Schema.String.annotate({
    description:
      'OpenID Connect Issuer URL\n\nAn URL using the https scheme with no query or fragment component that the OP asserts as its IssuerURL Identifier.\nIf IssuerURL discovery is supported , this value MUST be identical to the issuer value returned\nby WebFinger. This also MUST be identical to the iss Claim value in ID Tokens issued from this IssuerURL.',
    jsonSchemaExamples: ['https://playground.ory.sh/ory-hydra/public/'],
  }),
  jwks_uri: Schema.String.annotate({
    description:
      "OpenID Connect Well-Known JSON Web Keys URL\n\nURL of the OP's JSON Web Key Set [JWK] document. This contains the signing key(s) the RP uses to validate\nsignatures from the OP. The JWK Set MAY also contain the Server's encryption key(s), which are used by RPs\nto encrypt requests to the Server. When both signing and encryption keys are made available, a use (Key Use)\nparameter value is REQUIRED for all keys in the referenced JWK Set to indicate each key's intended usage.\nAlthough some algorithms allow the same key to be used for both signatures and encryption, doing so is\nNOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used to provide X.509 representations of\nkeys provided. When used, the bare key values MUST still be present and MUST match those in the certificate.",
    jsonSchemaExamples: ['https://{slug}.projects.oryapis.com/.well-known/jwks.json'],
  }),
  registration_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'OpenID Connect Dynamic Client Registration Endpoint URL',
      jsonSchemaExamples: ['https://playground.ory.sh/ory-hydra/admin/client'],
    }),
  ),
  request_object_signing_alg_values_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OpenID Connect Supported Request Object Signing Algorithms\n\nJSON array containing a list of the JWS signing algorithms (alg values) supported by the OP for Request Objects,\nwhich are described in Section 6.1 of OpenID Connect Core 1.0 [OpenID.Core]. These algorithms are used both when\nthe Request Object is passed by value (using the request parameter) and when it is passed by reference\n(using the request_uri parameter).',
    }),
  ),
  request_parameter_supported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OpenID Connect Request Parameter Supported\n\nBoolean value specifying whether the OP supports use of the request parameter, with true indicating support.',
    }),
  ),
  request_uri_parameter_supported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OpenID Connect Request URI Parameter Supported\n\nBoolean value specifying whether the OP supports use of the request_uri parameter, with true indicating support.',
    }),
  ),
  require_request_uri_registration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OpenID Connect Requires Request URI Registration\n\nBoolean value specifying whether the OP requires any request_uri values used to be pre-registered\nusing the request_uris registration parameter.',
    }),
  ),
  response_modes_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OAuth 2.0 Supported Response Modes\n\nJSON array containing a list of the OAuth 2.0 response_mode values that this OP supports.',
    }),
  ),
  response_types_supported: Schema.Array(Schema.String).annotate({
    description:
      'OAuth 2.0 Supported Response Types\n\nJSON array containing a list of the OAuth 2.0 response_type values that this OP supports. Dynamic OpenID\nProviders MUST support the code, id_token, and the token id_token Response Type values.',
  }),
  revocation_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "OAuth 2.0 Token Revocation URL\n\nURL of the authorization server's OAuth 2.0 revocation endpoint.",
    }),
  ),
  scopes_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OAuth 2.0 Supported Scope Values\n\nJSON array containing a list of the OAuth 2.0 [RFC6749] scope values that this server supports. The server MUST\nsupport the openid scope value. Servers MAY choose not to advertise some supported scope values even when this parameter is used',
    }),
  ),
  subject_types_supported: Schema.Array(Schema.String).annotate({
    description:
      'OpenID Connect Supported Subject Types\n\nJSON array containing a list of the Subject Identifier types that this OP supports. Valid types include\npairwise and public.',
  }),
  token_endpoint: Schema.String.annotate({
    description: 'OAuth 2.0 Token Endpoint URL',
    jsonSchemaExamples: ['https://playground.ory.sh/ory-hydra/public/oauth2/token'],
  }),
  token_endpoint_auth_methods_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OAuth 2.0 Supported Client Authentication Methods\n\nJSON array containing a list of Client Authentication methods supported by this Token Endpoint. The options are\nclient_secret_post, client_secret_basic, client_secret_jwt, and private_key_jwt, as described in Section 9 of OpenID Connect Core 1.0',
    }),
  ),
  userinfo_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "OpenID Connect Userinfo URL\n\nURL of the OP's UserInfo Endpoint.",
    }),
  ),
  userinfo_signed_response_alg: Schema.Array(Schema.String).annotate({
    description:
      'OpenID Connect User Userinfo Signing Algorithm\n\nAlgorithm used to sign OpenID Connect Userinfo Responses.',
  }),
  userinfo_signing_alg_values_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'OpenID Connect Supported Userinfo Signing Algorithm\n\nJSON array containing a list of the JWS [JWS] signing algorithms (alg values) [JWA] supported by the UserInfo Endpoint to encode the Claims in a JWT [JWT].',
    }),
  ),
}).annotate({
  description:
    'Includes links to several endpoints (for example `/oauth2/token`) and exposes information on supported signature algorithms\namong others.',
})

export type OidcConfiguration = Schema.Schema.Type<typeof OidcConfigurationSchema>

export const OidcUserInfoSchema = Schema.Struct({
  birthdate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "End-User's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format. The year MAY be 0000, indicating that it is omitted. To represent only the year, YYYY format is allowed. Note that depending on the underlying platform's date related function, providing just year can result in varying month and day, so the implementers need to take this factor into account to correctly process the dates.",
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "End-User's preferred e-mail address. Its value MUST conform to the RFC 5322 [RFC5322] addr-spec syntax. The RP MUST NOT rely upon this value being unique, as discussed in Section 5.7.",
    }),
  ),
  email_verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if the End-User's e-mail address has been verified; otherwise false. When this Claim Value is true, this means that the OP took affirmative steps to ensure that this e-mail address was controlled by the End-User at the time the verification was performed. The means by which an e-mail address is verified is context-specific, and dependent upon the trust framework or contractual agreements within which the parties are operating.",
    }),
  ),
  family_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Surname(s) or last name(s) of the End-User. Note that in some cultures, people can have multiple family names or no family name; all can be present, with the names being separated by space characters.',
    }),
  ),
  gender: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "End-User's gender. Values defined by this specification are female and male. Other values MAY be used when neither of the defined values are applicable.",
    }),
  ),
  given_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Given name(s) or first name(s) of the End-User. Note that in some cultures, people can have multiple given names; all can be present, with the names being separated by space characters.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "End-User's locale, represented as a BCP47 [RFC5646] language tag. This is typically an ISO 639-1 Alpha-2 [ISO639‑1] language code in lowercase and an ISO 3166-1 Alpha-2 [ISO3166‑1] country code in uppercase, separated by a dash. For example, en-US or fr-CA. As a compatibility note, some implementations have used an underscore as the separator rather than a dash, for example, en_US; Relying Parties MAY choose to accept this locale syntax as well.",
    }),
  ),
  middle_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Middle name(s) of the End-User. Note that in some cultures, people can have multiple middle names; all can be present, with the names being separated by space characters. Also note that in some cultures, middle names are not used.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "End-User's full name in displayable form including all name parts, possibly including titles and suffixes, ordered according to the End-User's locale and preferences.",
    }),
  ),
  nickname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Casual name of the End-User that may or may not be the same as the given_name. For instance, a nickname value of Mike might be returned alongside a given_name value of Michael.',
    }),
  ),
  phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "End-User's preferred telephone number. E.164 [E.164] is RECOMMENDED as the format of this Claim, for example, +1 (425) 555-1212 or +56 (2) 687 2400. If the phone number contains an extension, it is RECOMMENDED that the extension be represented using the RFC 3966 [RFC3966] extension syntax, for example, +1 (604) 555-1234;ext=5678.",
    }),
  ),
  phone_number_verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if the End-User's phone number has been verified; otherwise false. When this Claim Value is true, this means that the OP took affirmative steps to ensure that this phone number was controlled by the End-User at the time the verification was performed. The means by which a phone number is verified is context-specific, and dependent upon the trust framework or contractual agreements within which the parties are operating. When true, the phone_number Claim MUST be in E.164 format and any extensions MUST be represented in RFC 3966 format.",
    }),
  ),
  picture: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "URL of the End-User's profile picture. This URL MUST refer to an image file (for example, a PNG, JPEG, or GIF image file), rather than to a Web page containing an image. Note that this URL SHOULD specifically reference a profile photo of the End-User suitable for displaying when describing the End-User, rather than an arbitrary photo taken by the End-User.",
    }),
  ),
  preferred_username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Non-unique shorthand name by which the End-User wishes to be referred to at the RP, such as janedoe or j.doe. This value MAY be any valid JSON string including special characters such as @, /, or whitespace.',
    }),
  ),
  profile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "URL of the End-User's profile page. The contents of this Web page SHOULD be about the End-User.",
    }),
  ),
  sub: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Subject - Identifier for the End-User at the IssuerURL.',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "Time the End-User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
      }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "URL of the End-User's Web page or blog. This Web page SHOULD contain information published by the End-User or an organization that the End-User is affiliated with.",
    }),
  ),
  zoneinfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String from zoneinfo [zoneinfo] time zone database representing the End-User's time zone. For example, Europe/Paris or America/Los_Angeles.",
    }),
  ),
}).annotate({ description: 'OpenID Connect Userinfo' })

export type OidcUserInfo = Schema.Schema.Type<typeof OidcUserInfoSchema>

export const RejectOAuth2RequestSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The error should follow the OAuth2 error format (e.g. `invalid_request`, `login_required`).\n\nDefaults to `request_denied`.',
    }),
  ),
  error_debug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Debug contains information to help resolve the problem as a developer. Usually not exposed\nto the public but only in the server logs.',
    }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the error in a human readable format.' }),
  ),
  error_hint: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hint to help resolve the error.' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Represents the HTTP status code of the error (e.g. 401 or 403)\n\nDefaults to 400',
      }),
  ),
})

export type RejectOAuth2Request = Schema.Schema.Type<typeof RejectOAuth2RequestSchema>

export const TokenPaginationSchema = Schema.Struct({
  page_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(1000n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(250n)))
    .annotate({
      description:
        'Items per page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    }),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    }),
  ),
})

export type TokenPagination = Schema.Schema.Type<typeof TokenPaginationSchema>

export const TokenPaginationHeadersSchema = Schema.Struct({
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The link header contains pagination links.\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).\n\nin: header',
    }),
  ),
  'x-total-count': Schema.optionalKey(
    Schema.String.annotate({ description: 'The total number of clients.\n\nin: header' }),
  ),
})

export type TokenPaginationHeaders = Schema.Schema.Type<typeof TokenPaginationHeadersSchema>

export const TokenPaginationRequestParametersSchema = Schema.Struct({
  page_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(500n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(250n)))
    .annotate({
      description:
        'Items per Page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    }),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    }),
  ),
}).annotate({
  description:
    'The `Link` HTTP header contains multiple links (`first`, `next`, `last`, `previous`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/clients?page_size={limit}&page_token={offset}>; rel="{page}"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
})

export type TokenPaginationRequestParameters = Schema.Schema.Type<
  typeof TokenPaginationRequestParametersSchema
>

export const TokenPaginationResponseHeadersSchema = Schema.Struct({
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Link HTTP Header\n\nThe `Link` header contains a comma-delimited list of links to the following pages:\n\nfirst: The first page of results.\nnext: The next page of results.\nprev: The previous page of results.\nlast: The last page of results.\n\nPages are omitted if they do not exist. For example, if there is no next page, the `next` link is omitted. Examples:\n\n</clients?page_size=5&page_token=0>; rel="first",</clients?page_size=5&page_token=15>; rel="next",</clients?page_size=5&page_token=5>; rel="prev",</clients?page_size=5&page_token=20>; rel="last"',
    }),
  ),
  'x-total-count': Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The X-Total-Count HTTP Header\n\nThe `X-Total-Count` header contains the total number of items in the collection.',
      }),
  ),
}).annotate({
  description:
    'The `Link` HTTP header contains multiple links (`first`, `next`, `last`, `previous`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/clients?page_size={limit}&page_token={offset}>; rel="{page}"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
})

export type TokenPaginationResponseHeaders = Schema.Schema.Type<
  typeof TokenPaginationResponseHeadersSchema
>

export const TrustOAuth2JwtGrantIssuerSchema = Schema.Struct({
  allow_any_subject: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The "allow_any_subject" indicates that the issuer is allowed to have any principal as the subject of the JWT.',
    }),
  ),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The "expires_at" indicates, when grant will expire, so we will reject assertion from "issuer" targeting "subject".',
  }),
  issuer: Schema.String.annotate({
    description:
      'The "issuer" identifies the principal that issued the JWT assertion (same as "iss" claim in JWT).',
    jsonSchemaExamples: ['https://jwt-idp.example.com'],
  }),
  jwk: JsonWebKeySchema,
  scope: Schema.Array(Schema.String).annotate({
    description:
      'The "scope" contains list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749])',
    jsonSchemaExamples: [['openid', 'offline']],
  }),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The "subject" identifies the principal that is the subject of the JWT.',
      jsonSchemaExamples: ['mike@example.com'],
    }),
  ),
}).annotate({ description: 'Trust OAuth2 JWT Bearer Grant Type Issuer Request Body' })

export type TrustOAuth2JwtGrantIssuer = Schema.Schema.Type<typeof TrustOAuth2JwtGrantIssuerSchema>

export const TrustedOAuth2JwtGrantJsonWebKeySchema = Schema.Struct({
  kid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The "key_id" is key unique identifier (same as kid header in jws/jwt).',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426655440000'],
    }),
  ),
  set: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The "set" is basically a name for a group(set) of keys. Will be the same as "issuer" in grant.',
      jsonSchemaExamples: ['https://jwt-idp.example.com'],
    }),
  ),
}).annotate({ description: 'OAuth2 JWT Bearer Grant Type Issuer Trusted JSON Web Key' })

export type TrustedOAuth2JwtGrantJsonWebKey = Schema.Schema.Type<
  typeof TrustedOAuth2JwtGrantJsonWebKeySchema
>

export const TrustedOAuth2JwtGrantIssuerSchema = Schema.Struct({
  allow_any_subject: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The "allow_any_subject" indicates that the issuer is allowed to have any principal as the subject of the JWT.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The "created_at" indicates, when grant was created.' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The "expires_at" indicates, when grant will expire, so we will reject assertion from "issuer" targeting "subject".',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['9edc811f-4e28-453c-9b46-4de65f00217f'] }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The "issuer" identifies the principal that issued the JWT assertion (same as "iss" claim in JWT).',
      jsonSchemaExamples: ['https://jwt-idp.example.com'],
    }),
  ),
  public_key: Schema.optionalKey(TrustedOAuth2JwtGrantJsonWebKeySchema),
  scope: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The "scope" contains list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749])',
      jsonSchemaExamples: [['openid', 'offline']],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The "subject" identifies the principal that is the subject of the JWT.',
      jsonSchemaExamples: ['mike@example.com'],
    }),
  ),
}).annotate({ description: 'OAuth2 JWT Bearer Grant Type Issuer Trust Relationship' })

export type TrustedOAuth2JwtGrantIssuer = Schema.Schema.Type<
  typeof TrustedOAuth2JwtGrantIssuerSchema
>

export const TrustedOAuth2JwtGrantIssuersSchema = Schema.Array(
  TrustedOAuth2JwtGrantIssuerSchema,
).annotate({ description: 'OAuth2 JWT Bearer Grant Type Issuer Trust Relationships' })

export type TrustedOAuth2JwtGrantIssuers = Schema.Schema.Type<
  typeof TrustedOAuth2JwtGrantIssuersSchema
>

export const UnexpectedErrorSchema = Schema.String

export type UnexpectedError = Schema.Schema.Type<typeof UnexpectedErrorSchema>

export const VerifiableCredentialPrimingResponseSchema = Schema.Struct({
  c_nonce: Schema.optionalKey(Schema.String),
  c_nonce_expires_in: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  error: Schema.optionalKey(Schema.String),
  error_debug: Schema.optionalKey(Schema.String),
  error_description: Schema.optionalKey(Schema.String),
  error_hint: Schema.optionalKey(Schema.String),
  format: Schema.optionalKey(Schema.String),
  status_code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type VerifiableCredentialPrimingResponse = Schema.Schema.Type<
  typeof VerifiableCredentialPrimingResponseSchema
>

export const VerifiableCredentialResponseSchema = Schema.Struct({
  credential_draft_00: Schema.optionalKey(Schema.String),
  format: Schema.optionalKey(Schema.String),
})

export type VerifiableCredentialResponse = Schema.Schema.Type<
  typeof VerifiableCredentialResponseSchema
>

export const VerifyUserCodeRequestSchema = Schema.Struct({
  client: Schema.optionalKey(OAuth2ClientSchema),
  device_code_request_id: Schema.optionalKey(Schema.String),
  request_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RequestURL is the original Device Authorization URL requested.',
    }),
  ),
  requested_access_token_audience: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
    }),
  ),
  requested_scope: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
    }),
  ),
})

export type VerifyUserCodeRequest = Schema.Schema.Type<typeof VerifyUserCodeRequestSchema>

export const VersionSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({ description: "Version is the service's version." }),
  ),
})

export type Version = Schema.Schema.Type<typeof VersionSchema>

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
  content: { 'application/json': { schema: Schema.Array(OAuth2ClientSchema) } },
  description: 'Paginated OAuth2 Client List Response',
}

export const getWellKnownJwksJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(JsonWebKeySetSchema),
})

export const getWellKnownOpenidConfigurationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OidcConfigurationSchema),
})

export const getAdminClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page_token: Schema.optionalKey(Schema.String),
      client_name: Schema.optionalKey(Schema.String),
      owner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OAuth2ClientSchema)),
})

export const postAdminClientsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OAuth2ClientSchema),
  response: Schema.toStandardSchemaV1(OAuth2ClientSchema),
})

export const getAdminClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuth2ClientSchema),
})

export const putAdminClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OAuth2ClientSchema),
  response: Schema.toStandardSchemaV1(OAuth2ClientSchema),
})

export const deleteAdminClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchAdminClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(JsonPatchDocumentSchema),
  response: Schema.toStandardSchemaV1(OAuth2ClientSchema),
})

export const putAdminClientsIdLifespansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OAuth2ClientTokenLifespansSchema),
  response: Schema.toStandardSchemaV1(OAuth2ClientSchema),
})

export const postAdminClientsIdSecretsRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuth2ClientSchema),
})

export const deleteAdminClientsIdSecretsRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuth2ClientSchema),
})

export const getAdminKeysSetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String })),
  response: Schema.toStandardSchemaV1(JsonWebKeySetSchema),
})

export const putAdminKeysSetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String })),
  json: Schema.toStandardSchemaV1(JsonWebKeySetSchema),
  response: Schema.toStandardSchemaV1(JsonWebKeySetSchema),
})

export const postAdminKeysSetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateJsonWebKeySetSchema),
  response: Schema.toStandardSchemaV1(JsonWebKeySetSchema),
})

export const deleteAdminKeysSetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String })),
})

export const getAdminKeysSetKidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String, kid: Schema.String })),
  response: Schema.toStandardSchemaV1(JsonWebKeySetSchema),
})

export const putAdminKeysSetKidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String, kid: Schema.String })),
  json: Schema.toStandardSchemaV1(JsonWebKeySchema),
  response: Schema.toStandardSchemaV1(JsonWebKeySchema),
})

export const deleteAdminKeysSetKidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String, kid: Schema.String })),
})

export const getAdminOauth2AuthRequestsConsentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ consent_challenge: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuth2ConsentRequestSchema),
})

export const putAdminOauth2AuthRequestsConsentAcceptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ consent_challenge: Schema.String })),
  json: Schema.toStandardSchemaV1(AcceptOAuth2ConsentRequestSchema),
  response: Schema.toStandardSchemaV1(OAuth2RedirectToSchema),
})

export const putAdminOauth2AuthRequestsConsentRejectHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ consent_challenge: Schema.String })),
  json: Schema.toStandardSchemaV1(RejectOAuth2RequestSchema),
  response: Schema.toStandardSchemaV1(OAuth2RedirectToSchema),
})

export const putAdminOauth2AuthRequestsDeviceAcceptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ device_challenge: Schema.String })),
  json: Schema.toStandardSchemaV1(AcceptDeviceUserCodeRequestSchema),
  response: Schema.toStandardSchemaV1(OAuth2RedirectToSchema),
})

export const getAdminOauth2AuthRequestsLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ login_challenge: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuth2LoginRequestSchema),
})

export const putAdminOauth2AuthRequestsLoginAcceptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ login_challenge: Schema.String })),
  json: Schema.toStandardSchemaV1(AcceptOAuth2LoginRequestSchema),
  response: Schema.toStandardSchemaV1(OAuth2RedirectToSchema),
})

export const putAdminOauth2AuthRequestsLoginRejectHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ login_challenge: Schema.String })),
  json: Schema.toStandardSchemaV1(RejectOAuth2RequestSchema),
  response: Schema.toStandardSchemaV1(OAuth2RedirectToSchema),
})

export const getAdminOauth2AuthRequestsLogoutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ logout_challenge: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuth2LogoutRequestSchema),
})

export const putAdminOauth2AuthRequestsLogoutAcceptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ logout_challenge: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuth2RedirectToSchema),
})

export const putAdminOauth2AuthRequestsLogoutRejectHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ logout_challenge: Schema.String })),
})

export const getAdminOauth2AuthSessionsConsentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(500n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page_token: Schema.optionalKey(Schema.String),
      subject: Schema.String,
      login_session_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuth2ConsentSessionsSchema),
})

export const deleteAdminOauth2AuthSessionsConsentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      subject: Schema.optionalKey(Schema.String),
      client: Schema.optionalKey(Schema.String),
      consent_request_id: Schema.optionalKey(Schema.String),
      all: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const deleteAdminOauth2AuthSessionsLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      subject: Schema.optionalKey(Schema.String),
      sid: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAdminOauth2IntrospectHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An optional, space separated list of required scopes. If the access token was not granted one of the\nscopes, the result of active will be false.',
        }),
      ),
      token: Schema.String.annotate({
        description:
          'The string value of the token. For access tokens, this\nis the "access_token" value returned from the token endpoint\ndefined in OAuth 2.0. For refresh tokens, this is the "refresh_token"\nvalue returned.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(IntrospectedOAuth2TokenSchema),
})

export const deleteAdminOauth2TokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
})

export const getAdminTrustGrantsJwtBearerIssuersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page_token: Schema.optionalKey(Schema.String),
      issuer: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrustedOAuth2JwtGrantIssuersSchema),
})

export const postAdminTrustGrantsJwtBearerIssuersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TrustOAuth2JwtGrantIssuerSchema),
  response: Schema.toStandardSchemaV1(TrustedOAuth2JwtGrantIssuerSchema),
})

export const getAdminTrustGrantsJwtBearerIssuersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TrustedOAuth2JwtGrantIssuerSchema),
})

export const deleteAdminTrustGrantsJwtBearerIssuersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postCredentialsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateVerifiableCredentialRequestBodySchema),
  response: Schema.toStandardSchemaV1(VerifiableCredentialResponseSchema),
})

export const getHealthAliveHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthStatusSchema),
})

export const getHealthReadyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: 'Always "ok".' })),
    }),
  ),
})

export const getOauth2AuthHandler = defineHandler({})

export const postOauth2DeviceAuthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DeviceAuthorizationSchema),
})

export const getOauth2DeviceVerifyHandler = defineHandler({})

export const postOauth2RegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OAuth2ClientSchema),
  response: Schema.toStandardSchemaV1(OAuth2ClientSchema),
})

export const getOauth2RegisterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuth2ClientSchema),
})

export const putOauth2RegisterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OAuth2ClientSchema),
  response: Schema.toStandardSchemaV1(OAuth2ClientSchema),
})

export const deleteOauth2RegisterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postOauth2RevokeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      client_secret: Schema.optionalKey(Schema.String),
      token: Schema.String,
    }),
  ),
})

export const getOauth2SessionsLogoutHandler = defineHandler({})

export const postOauth2TokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      code: Schema.optionalKey(Schema.String),
      grant_type: Schema.String,
      redirect_uri: Schema.optionalKey(Schema.String),
      refresh_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuth2TokenExchangeSchema),
})

export const getUserinfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OidcUserInfoSchema),
})

export const getVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.String.annotate({ description: 'The version of Ory Hydra.' }),
      ),
    }),
  ),
})
