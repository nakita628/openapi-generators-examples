import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const VerifiableCredentialProofSchema = z.object({
  jwt: z.string().exactOptional(),
  proof_type: z.string().exactOptional(),
})

export type VerifiableCredentialProof = z.infer<typeof VerifiableCredentialProofSchema>

export const CreateVerifiableCredentialRequestBodySchema = z.object({
  format: z.string().exactOptional(),
  proof: VerifiableCredentialProofSchema.exactOptional(),
  types: z.array(z.string()).exactOptional(),
})

export type CreateVerifiableCredentialRequestBody = z.infer<
  typeof CreateVerifiableCredentialRequestBodySchema
>

export const DefaultErrorSchema = z
  .any()
  .meta({
    description:
      'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
  })

export type DefaultError = z.infer<typeof DefaultErrorSchema>

export const NullDurationSchema = z
  .string()
  .regex(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)
  .meta({ description: 'Specify a time duration in milliseconds, seconds, minutes, hours.' })

export type NullDuration = z.infer<typeof NullDurationSchema>

export const JsonWebKeySchema = z.object({
  alg: z
    .string()
    .meta({
      description:
        'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
      examples: ['RS256'],
    }),
  crv: z
    .string()
    .meta({ examples: ['P-256'] })
    .exactOptional(),
  d: z
    .string()
    .meta({
      examples: [
        'T_N8I-6He3M8a7X1vWt6TGIx4xB_GP3Mb4SsZSA4v-orvJzzRiQhLlRR81naWYxfQAYt5isDI6_C2L9bdWo4FFPjGQFvNoRX-_sBJyBI_rl-TBgsZYoUlAj3J92WmY2inbA-PwyJfsaIIDceYBC-eX-xiCu6qMqkZi3MwQAFL6bMdPEM0z4JBcwFT3VdiWAIRUuACWQwrXMq672x7fMuaIaHi7XDGgt1ith23CLfaREmJku9PQcchbt_uEY-hqrFY6ntTtS4paWWQj86xLL94S-Tf6v6xkL918PfLSOTq6XCzxvlFwzBJqApnAhbwqLjpPhgUG04EDRrqrSBc5Y1BLevn6Ip5h1AhessBp3wLkQgz_roeckt-ybvzKTjESMuagnpqLvOT7Y9veIug2MwPJZI2VjczRc1vzMs25XrFQ8DpUy-bNdp89TmvAXwctUMiJdgHloJw23Cv03gIUAkDnsTqZmkpbIf-crpgNKFmQP_EDKoe8p_PXZZgfbRri3NoEVGP7Mk6yEu8LjJhClhZaBNjuWw2-KlBfOA3g79mhfBnkInee5KO9mGR50qPk1V-MorUYNTFMZIm0kFE6eYVWFBwJHLKYhHU34DoiK1VP-svZpC2uAMFNA_UJEwM9CQ2b8qe4-5e9aywMvwcuArRkAB5mBIfOaOJao3mfukKAE',
      ],
    })
    .exactOptional(),
  dp: z
    .string()
    .meta({
      examples: [
        'G4sPXkc6Ya9y8oJW9_ILj4xuppu0lzi_H7VTkS8xj5SdX3coE0oimYwxIi2emTAue0UOa5dpgFGyBJ4c8tQ2VF402XRugKDTP8akYhFo5tAA77Qe_NmtuYZc3C3m3I24G2GvR5sSDxUyAN2zq8Lfn9EUms6rY3Ob8YeiKkTiBj0',
      ],
    })
    .exactOptional(),
  dq: z
    .string()
    .meta({
      examples: [
        's9lAH9fggBsoFR8Oac2R_E2gw282rT2kGOAhvIllETE1efrA6huUUvMfBcMpn8lqeW6vzznYY5SSQF7pMdC_agI3nG8Ibp1BUb0JUiraRNqUfLhcQb_d9GF4Dh7e74WbRsobRonujTYN1xCaP6TO61jvWrX-L18txXw494Q_cgk',
      ],
    })
    .exactOptional(),
  e: z
    .string()
    .meta({ examples: ['AQAB'] })
    .exactOptional(),
  k: z
    .string()
    .meta({ examples: ['GawgguFyGrWKav7AX4VKUg'] })
    .exactOptional(),
  kid: z
    .string()
    .meta({
      description:
        'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
      examples: ['1603dfe0af8f4596'],
    }),
  kty: z
    .string()
    .meta({
      description:
        'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
      examples: ['RSA'],
    }),
  n: z
    .string()
    .meta({
      examples: [
        'vTqrxUyQPl_20aqf5kXHwDZrel-KovIp8s7ewJod2EXHl8tWlRB3_Rem34KwBfqlKQGp1nqah-51H4Jzruqe0cFP58hPEIt6WqrvnmJCXxnNuIB53iX_uUUXXHDHBeaPCSRoNJzNysjoJ30TIUsKBiirhBa7f235PXbKiHducLevV6PcKxJ5cY8zO286qJLBWSPm-OIevwqsIsSIH44Qtm9sioFikhkbLwoqwWORGAY0nl6XvVOlhADdLjBSqSAeT1FPuCDCnXwzCDR8N9IFB_IjdStFkC-rVt2K5BYfPd0c3yFp_vHR15eRd0zJ8XQ7woBC8Vnsac6Et1pKS59pX6256DPWu8UDdEOolKAPgcd_g2NpA76cAaF_jcT80j9KrEzw8Tv0nJBGesuCjPNjGs_KzdkWTUXt23Hn9QJsdc1MZuaW0iqXBepHYfYoqNelzVte117t4BwVp0kUM6we0IqyXClaZgOI8S-WDBw2_Ovdm8e5NmhYAblEVoygcX8Y46oH6bKiaCQfKCFDMcRgChme7AoE1yZZYsPbaG_3IjPrC4LBMHQw8rM9dWjJ8ImjicvZ1pAm0dx-KHCP3y5PVKrxBDf1zSOsBRkOSjB8TPODnJMz6-jd5hTtZxpZPwPoIdCanTZ3ZD6uRBpTmDwtpRGm63UQs1m5FWPwb0T2IF0',
      ],
    })
    .exactOptional(),
  p: z
    .string()
    .meta({
      examples: [
        '6NbkXwDWUhi-eR55Cgbf27FkQDDWIamOaDr0rj1q0f1fFEz1W5A_09YvG09Fiv1AO2-D8Rl8gS1Vkz2i0zCSqnyy8A025XOcRviOMK7nIxE4OH_PEsko8dtIrb3TmE2hUXvCkmzw9EsTF1LQBOGC6iusLTXepIC1x9ukCKFZQvdgtEObQ5kzd9Nhq-cdqmSeMVLoxPLd1blviVT9Vm8-y12CtYpeJHOaIDtVPLlBhJiBoPKWg3vxSm4XxIliNOefqegIlsmTIa3MpS6WWlCK3yHhat0Q-rRxDxdyiVdG_wzJvp0Iw_2wms7pe-PgNPYvUWH9JphWP5K38YqEBiJFXQ',
      ],
    })
    .exactOptional(),
  q: z
    .string()
    .meta({
      examples: [
        '0A1FmpOWR91_RAWpqreWSavNaZb9nXeKiBo0DQGBz32DbqKqQ8S4aBJmbRhJcctjCLjain-ivut477tAUMmzJwVJDDq2MZFwC9Q-4VYZmFU4HJityQuSzHYe64RjN-E_NQ02TWhG3QGW6roq6c57c99rrUsETwJJiwS8M5p15Miuz53DaOjv-uqqFAFfywN5WkxHbraBcjHtMiQuyQbQqkCFh-oanHkwYNeytsNhTu2mQmwR5DR2roZ2nPiFjC6nsdk-A7E3S3wMzYYFw7jvbWWoYWo9vB40_MY2Y0FYQSqcDzcBIcq_0tnnasf3VW4Fdx6m80RzOb2Fsnln7vKXAQ',
      ],
    })
    .exactOptional(),
  qi: z
    .string()
    .meta({
      examples: [
        'GyM_p6JrXySiz1toFgKbWV-JdI3jQ4ypu9rbMWx3rQJBfmt0FoYzgUIZEVFEcOqwemRN81zoDAaa-Bk0KWNGDjJHZDdDmFhW3AN7lI-puxk_mHZGJ11rxyR8O55XLSe3SPmRfKwZI6yU24ZxvQKFYItdldUKGzO6Ia6zTKhAVRU',
      ],
    })
    .exactOptional(),
  use: z
    .string()
    .meta({
      description:
        'Use ("public key use") identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
      examples: ['sig'],
    }),
  x: z
    .string()
    .meta({ examples: ['f83OJ3D2xF1Bg8vub9tLe1gHMzV76e8Tus9uPHvRVEU'] })
    .exactOptional(),
  x5c: z
    .array(z.string())
    .meta({
      description:
        'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
    })
    .exactOptional(),
  y: z
    .string()
    .meta({ examples: ['x_FEzRu9m36HLN_tue659LNpXW6pCyStikYjKIWI5a0'] })
    .exactOptional(),
})

export type JsonWebKey = z.infer<typeof JsonWebKeySchema>

export const JsonWebKeySetSchema = z
  .object({
    keys: z
      .array(JsonWebKeySchema)
      .meta({
        description:
          'List of JSON Web Keys\n\nThe value of the "keys" parameter is an array of JSON Web Key (JWK)\nvalues. By default, the order of the JWK values within the array does\nnot imply an order of preference among them, although applications\nof JWK Sets can choose to assign a meaning to the order for their\npurposes, if desired.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON Web Key Set' })

export type JsonWebKeySet = z.infer<typeof JsonWebKeySetSchema>

export const JSONRawMessageSchema = z.any()

export type JSONRawMessage = z.infer<typeof JSONRawMessageSchema>

export const OAuth2ClientSchema = z
  .object({
    access_token_strategy: z
      .string()
      .meta({
        description:
          'OAuth 2.0 Access Token Strategy\n\nAccessTokenStrategy is the strategy used to generate access tokens.\nValid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.com/docs/oauth2-oidc/jwt-access-token\nSetting the strategy here overrides the global setting in `strategies.access_token`.',
      })
      .exactOptional(),
    allowed_cors_origins: z
      .array(z.string())
      .meta({
        description:
          "OAuth 2.0 Client Allowed CORS Origins\n\nOne or more URLs (scheme://host[:port]) which are allowed to make CORS requests\nto the /oauth/token endpoint. If this array is empty, the server's CORS origin configuration (`CORS_ALLOWED_ORIGINS`)\nwill be used instead. If this array is set, the allowed origins are appended to the server's CORS origin configuration.\nBe aware that environment variable `CORS_ENABLED` MUST be set to `true` for this to work.",
      })
      .exactOptional(),
    audience: z
      .array(z.string())
      .meta({
        description:
          'OAuth 2.0 Client Audience\n\nAn allow-list defining the audiences this client is allowed to request tokens for. An audience limits\nthe applicability of an OAuth 2.0 Access Token to, for example, certain API endpoints. The value is a list\nof URLs. URLs MUST NOT contain whitespaces.',
        examples: ['https://mydomain.com/api/users, https://mydomain.com/api/posts'],
      })
      .exactOptional(),
    authorization_code_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
    authorization_code_grant_id_token_lifespan: NullDurationSchema.exactOptional(),
    authorization_code_grant_refresh_token_lifespan: NullDurationSchema.exactOptional(),
    backchannel_logout_session_required: z
      .boolean()
      .meta({
        description:
          'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout\nToken to identify the RP session with the OP when the backchannel_logout_uri is used.\nIf omitted, the default value is false.',
      })
      .exactOptional(),
    backchannel_logout_uri: z
      .string()
      .meta({
        description:
          'OpenID Connect Back-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
      })
      .exactOptional(),
    client_credentials_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          'OAuth 2.0 Client ID\n\nThe ID is immutable. If no ID is provided, a UUID4 will be generated.',
      })
      .exactOptional(),
    client_name: z
      .string()
      .meta({
        description:
          'OAuth 2.0 Client Name\n\nThe human-readable name of the client to be presented to the\nend-user during authorization.',
      })
      .exactOptional(),
    client_secret: z
      .string()
      .meta({
        description:
          'OAuth 2.0 Client Secret\n\nThe secret will be included in the create request as cleartext, and then\nnever again. The secret is kept in hashed format and is not recoverable once lost.',
      })
      .exactOptional(),
    client_secret_expires_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'OAuth 2.0 Client Secret Expires At\n\nThe field is currently not supported and its value is always 0.',
      })
      .exactOptional(),
    client_uri: z
      .string()
      .meta({
        description:
          'OAuth 2.0 Client URI\n\nClientURI is a URL string of a web page providing information about the client.\nIf present, the server SHOULD display this URL to the end-user in\na clickable fashion.',
      })
      .exactOptional(),
    contacts: z
      .array(z.string())
      .meta({
        description:
          'OAuth 2.0 Client Contact\n\nAn array of strings representing ways to contact people responsible\nfor this client, typically email addresses.',
        examples: ['help@example.org'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "OAuth 2.0 Client Creation Date\n\nCreatedAt returns the timestamp of the client's creation.",
      })
      .exactOptional(),
    device_authorization_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
    device_authorization_grant_id_token_lifespan: NullDurationSchema.exactOptional(),
    device_authorization_grant_refresh_token_lifespan: NullDurationSchema.exactOptional(),
    frontchannel_logout_session_required: z
      .boolean()
      .meta({
        description:
          'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be\nincluded to identify the RP session with the OP when the frontchannel_logout_uri is used.\nIf omitted, the default value is false.',
      })
      .exactOptional(),
    frontchannel_logout_uri: z
      .string()
      .meta({
        description:
          'OpenID Connect Front-Channel Logout URI\n\nRP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query\nparameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the\nrequest and to determine which of the potentially multiple sessions is to be logged out; if either is\nincluded, both MUST be.',
      })
      .exactOptional(),
    grant_types: z
      .array(z.string())
      .meta({
        description:
          'OAuth 2.0 Client Grant Types\n\nAn array of OAuth 2.0 grant types the client is allowed to use. Can be one\nof:\n\nClient Credentials Grant: `client_credentials`\nAuthorization Code Grant: `authorization_code`\nOpenID Connect Implicit Grant (deprecated!): `implicit`\nRefresh Token Grant: `refresh_token`\nOAuth 2.0 Token Exchange: `urn:ietf:params:oauth:grant-type:jwt-bearer`\nOAuth 2.0 Device Code Grant: `urn:ietf:params:oauth:grant-type:device_code`',
      })
      .exactOptional(),
    implicit_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
    implicit_grant_id_token_lifespan: NullDurationSchema.exactOptional(),
    jwks: JsonWebKeySetSchema.exactOptional(),
    jwks_uri: z
      .string()
      .meta({
        description:
          "OAuth 2.0 Client JSON Web Key Set URL\n\nURL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains\nthe signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the\nClient's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing\nand encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced\nJWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both\nsignatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used\nto provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST\nmatch those in the certificate.",
      })
      .exactOptional(),
    jwt_bearer_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
    logo_uri: z
      .string()
      .meta({
        description: "OAuth 2.0 Client Logo URI\n\nA URL string referencing the client's logo.",
      })
      .exactOptional(),
    metadata: JSONRawMessageSchema.exactOptional(),
    owner: z
      .string()
      .meta({
        description:
          'OAuth 2.0 Client Owner\n\nOwner is a string identifying the owner of the OAuth 2.0 Client.',
      })
      .exactOptional(),
    policy_uri: z
      .string()
      .meta({
        description:
          'OAuth 2.0 Client Policy URI\n\nPolicyURI is a URL string that points to a human-readable privacy policy document\nthat describes how the deployment organization collects, uses,\nretains, and discloses personal data.',
      })
      .exactOptional(),
    post_logout_redirect_uris: z
      .array(z.string())
      .meta({
        description:
          "Allowed Post-Redirect Logout URIs\n\nArray of URLs supplied by the RP to which it MAY request that the End-User's User Agent be redirected using the\npost_logout_redirect_uri parameter after a logout has been performed.",
      })
      .exactOptional(),
    redirect_uris: z
      .array(z.string())
      .meta({
        description:
          'OAuth 2.0 Client Redirect URIs\n\nRedirectURIs is an array of allowed redirect urls for the client.',
        examples: ['http://mydomain/oauth/callback'],
      })
      .exactOptional(),
    refresh_token_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
    refresh_token_grant_id_token_lifespan: NullDurationSchema.exactOptional(),
    refresh_token_grant_refresh_token_lifespan: NullDurationSchema.exactOptional(),
    registration_access_token: z
      .string()
      .meta({
        description:
          'OpenID Connect Dynamic Client Registration Access Token\n\nRegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client\nusing Dynamic Client Registration.',
      })
      .exactOptional(),
    registration_client_uri: z
      .string()
      .meta({
        description:
          'OpenID Connect Dynamic Client Registration URL\n\nRegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
      })
      .exactOptional(),
    request_object_signing_alg: z
      .string()
      .meta({
        description:
          'OpenID Connect Request Object Signing Algorithm\n\nJWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects\nfrom this Client MUST be rejected, if not signed with this algorithm.',
      })
      .exactOptional(),
    request_uris: z
      .array(z.string())
      .meta({
        description:
          'OpenID Connect Request URIs\n\nArray of request_uri values that are pre-registered by the RP for use at the OP. Servers MAY cache the\ncontents of the files referenced by these URIs and not retrieve them at the time they are used in a request.\nOPs can require that request_uri values used be pre-registered with the require_request_uri_registration\ndiscovery parameter.',
      })
      .exactOptional(),
    response_types: z
      .array(z.string())
      .meta({
        description:
          'OAuth 2.0 Client Response Types\n\nAn array of the OAuth 2.0 response type strings that the client can\nuse at the authorization endpoint. Possible values are:\n\n`code` for Authorization Code Grant.\n`token` or `id_token` or `token id_token` for OpenID Connect Implicit Grant (not recommended).\n`code token` or `code id_token` or `code token id_token` for OpenID Connect Hybrid Flow (not recommended).',
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          'OAuth 2.0 Client Scope\n\nScope is a string containing a space-separated list of scope values (as\ndescribed in Section 3.3 of OAuth 2.0 [RFC6749]) that the client\ncan use when requesting access tokens.',
        examples: ['scope1 scope-2 scope.3 scope:4'],
      })
      .exactOptional(),
    sector_identifier_uri: z
      .string()
      .meta({
        description:
          'OpenID Connect Sector Identifier URI\n\nURL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a\nfile with a single JSON array of redirect_uri values.',
      })
      .exactOptional(),
    skip_consent: z
      .boolean()
      .meta({
        description:
          'SkipConsent skips the consent screen for this client. This field can only\nbe set from the admin API.',
      })
      .exactOptional(),
    skip_logout_consent: z
      .boolean()
      .meta({
        description:
          'SkipLogoutConsent skips the logout consent screen for this client. This field can only\nbe set from the admin API.',
      })
      .exactOptional(),
    subject_type: z
      .string()
      .meta({
        description:
          'OpenID Connect Subject Type\n\nThe `subject_types_supported` Discovery parameter contains a\nlist of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
      })
      .exactOptional(),
    token_endpoint_auth_method: z
      .string()
      .default('client_secret_basic')
      .meta({
        description:
          'OAuth 2.0 Token Endpoint Authentication Method\n\nRequested Client Authentication method for the Token Endpoint. The options are:\n\n`client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header.\n`client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body.\n`private_key_jwt`: Use JSON Web Tokens to authenticate the client.\n`none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
      })
      .exactOptional(),
    token_endpoint_auth_signing_alg: z
      .string()
      .meta({
        description:
          'OAuth 2.0 Token Endpoint Signing Algorithm\n\nRequested Client Authentication signing algorithm for the Token Endpoint.',
      })
      .exactOptional(),
    tos_uri: z
      .string()
      .meta({
        description:
          'OAuth 2.0 Client Terms of Service URI\n\nA URL string pointing to a human-readable terms of service\ndocument for the client that describes a contractual relationship\nbetween the end-user and the client that the end-user accepts when\nauthorizing the client.',
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'OAuth 2.0 Client Last Update Date\n\nUpdatedAt returns the timestamp of the last update.',
      })
      .exactOptional(),
    userinfo_signed_response_alg: z
      .string()
      .meta({
        description:
          'OpenID Connect Request Userinfo Signed Response Algorithm\n\nJWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT\n[JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims\nas a UTF-8 encoded JSON object using the application/json content-type.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'OAuth 2.0 Clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
  })

export type OAuth2Client = z.infer<typeof OAuth2ClientSchema>

export const NullTime2Schema = z.iso.datetime({ offset: true })

export type NullTime2 = z.infer<typeof NullTime2Schema>

export const DeviceUserAuthRequestSchema = z.object({
  challenge: z
    .string()
    .meta({
      description:
        'ID is the identifier ("device challenge") of the device grant request. It is used to\nidentify the session.',
    }),
  client: OAuth2ClientSchema.exactOptional(),
  handled_at: NullTime2Schema.exactOptional(),
  request_url: z
    .string()
    .meta({ description: 'RequestURL is the original Device Authorization URL requested.' })
    .exactOptional(),
  requested_access_token_audience: z
    .array(z.string())
    .meta({
      description:
        'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
    })
    .exactOptional(),
  requested_scope: z
    .array(z.string())
    .meta({
      description: 'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
    })
    .exactOptional(),
})

export type DeviceUserAuthRequest = z.infer<typeof DeviceUserAuthRequestSchema>

export const NullBoolSchema = z.boolean().nullable()

export type NullBool = z.infer<typeof NullBoolSchema>

export const NullIntSchema = z.int().nullable()

export type NullInt = z.infer<typeof NullIntSchema>

export const NullStringSchema = z.string().nullable()

export type NullString = z.infer<typeof NullStringSchema>

export const NullTimeSchema = z.iso.datetime({ offset: true }).nullable()

export type NullTime = z.infer<typeof NullTimeSchema>

export const NullUUIDSchema = z.string().nullable()

export type NullUUID = z.infer<typeof NullUUIDSchema>

export const RFC6749ErrorJsonSchema = z.object({
  error: z.string().exactOptional(),
  error_debug: z.string().exactOptional(),
  error_description: z.string().exactOptional(),
  error_hint: z.string().exactOptional(),
  status_code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type RFC6749ErrorJson = z.infer<typeof RFC6749ErrorJsonSchema>

export const TimeSchema = z.iso.datetime({ offset: true })

export type Time = z.infer<typeof TimeSchema>

export const UUIDSchema = z.string()

export type UUID = z.infer<typeof UUIDSchema>

export const AcceptDeviceUserCodeRequestSchema = z
  .object({ user_code: z.string().exactOptional() })
  .meta({ description: 'Contains information on an device verification' })

export type AcceptDeviceUserCodeRequest = z.infer<typeof AcceptDeviceUserCodeRequestSchema>

export const AcceptOAuth2ConsentRequestSessionSchema = z.object({
  access_token: z
    .any()
    .meta({
      description:
        'AccessToken sets session data for the access and refresh token, as well as any future tokens issued by the\nrefresh grant. Keep in mind that this data will be available to anyone performing OAuth 2.0 Challenge Introspection.\nIf only your services can perform OAuth 2.0 Challenge Introspection, this is usually fine. But if third parties\ncan access that endpoint as well, sensitive data from the session might be exposed to them. Use with care!',
    })
    .exactOptional(),
  id_token: z
    .any()
    .meta({
      description:
        "IDToken sets session data for the OpenID Connect ID token. Keep in mind that the session'id payloads are readable\nby anyone that has access to the ID Challenge. Use with care!",
    })
    .exactOptional(),
})

export type AcceptOAuth2ConsentRequestSession = z.infer<
  typeof AcceptOAuth2ConsentRequestSessionSchema
>

export const AcceptOAuth2ConsentRequestSchema = z.object({
  context: JSONRawMessageSchema.exactOptional(),
  grant_access_token_audience: z
    .array(z.string())
    .meta({
      description:
        'GrantedAudience sets the audience the user authorized the client to use. Should be a subset of `requested_access_token_audience`.',
    })
    .exactOptional(),
  grant_scope: z
    .array(z.string())
    .meta({
      description:
        'GrantScope sets the scope the user authorized the client to use. Should be a subset of `requested_scope`.',
    })
    .exactOptional(),
  remember: z
    .boolean()
    .meta({
      description:
        'Remember, if set to true, tells ORY Hydra to remember this consent authorization and reuse it if the same\nclient asks the same user for the same, or a subset of, scope.',
    })
    .exactOptional(),
  remember_for: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'RememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
    })
    .exactOptional(),
  session: AcceptOAuth2ConsentRequestSessionSchema.exactOptional(),
})

export type AcceptOAuth2ConsentRequest = z.infer<typeof AcceptOAuth2ConsentRequestSchema>

export const AcceptOAuth2LoginRequestSchema = z.object({
  acr: z
    .string()
    .meta({
      description:
        'ACR sets the Authentication AuthorizationContext Class Reference value for this authentication session. You can use it\nto express that, for example, a user authenticated using two-factor authentication.',
    })
    .exactOptional(),
  amr: z
    .array(z.string())
    .meta({
      description:
        'AMR sets the Authentication Methods References value for this\nauthentication session. You can use it to specify the method a user used to\nauthenticate. For example, if the acr indicates a user used two-factor\nauthentication, the amr can express they used a software-secured key.',
    })
    .exactOptional(),
  context: JSONRawMessageSchema.exactOptional(),
  extend_session_lifespan: z
    .boolean()
    .meta({
      description:
        'Extend OAuth2 authentication session lifespan\n\nIf set to `true`, the OAuth2 authentication cookie lifespan is extended. This is for example useful if you want the user to be able to use `prompt=none` continuously.\n\nThis value can only be set to `true` if the user has an authentication, which is the case if the `skip` value is `true`.',
    })
    .exactOptional(),
  force_subject_identifier: z
    .string()
    .meta({
      description:
        'ForceSubjectIdentifier forces the "pairwise" user ID of the end-user that authenticated. The "pairwise" user ID refers to the\n(Pairwise Identifier Algorithm)[http://openid.net/specs/openid-connect-core-1_0.html#PairwiseAlg] of the OpenID\nConnect specification. It allows you to set an obfuscated subject ("user") identifier that is unique to the client.\n\nPlease note that this changes the user ID on endpoint /userinfo and sub claim of the ID Token. It does not change the\nsub claim in the OAuth 2.0 Introspection.\n\nPer default, ORY Hydra handles this value with its own algorithm. In case you want to set this yourself\nyou can use this field. Please note that setting this field has no effect if `pairwise` is not configured in\nORY Hydra or the OAuth 2.0 Client does not expect a pairwise identifier (set via `subject_type` key in the client\'s\nconfiguration).\n\nPlease also be aware that ORY Hydra is unable to properly compute this value during authentication. This implies\nthat you have to compute this value on every authentication process (probably depending on the client ID or some\nother unique value).\n\nIf you fail to compute the proper value, then authentication processes which have id_token_hint set might fail.',
    })
    .exactOptional(),
  identity_provider_session_id: z
    .string()
    .meta({
      description:
        'IdentityProviderSessionID is the session ID of the end-user that authenticated.\nIf specified, we will use this value to propagate the logout.',
    })
    .exactOptional(),
  remember: z
    .boolean()
    .meta({
      description:
        'Remember, if set to true, tells Ory Hydra to remember this user by telling the user agent (browser) to store\na cookie with authentication data. If the same user performs another OAuth 2.0 Authorization Request, they\nwill not be asked to log in again.',
    })
    .exactOptional(),
  remember_for: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'RememberFor sets how long the authentication should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered for the duration of the browser session (using a session cookie).',
    })
    .exactOptional(),
  subject: z
    .string()
    .meta({ description: 'Subject is the user ID of the end-user that authenticated.' }),
})

export type AcceptOAuth2LoginRequest = z.infer<typeof AcceptOAuth2LoginRequestSchema>

export const CreateJsonWebKeySetSchema = z
  .object({
    alg: z
      .string()
      .meta({
        description:
          'JSON Web Key Algorithm\n\nThe algorithm to be used for creating the key. Supports `RS256`, `ES256`, `ES512`, `HS512`, and `HS256`.',
      }),
    kid: z
      .string()
      .meta({ description: 'JSON Web Key ID\n\nThe Key ID of the key to be created.' }),
    use: z
      .string()
      .meta({
        description:
          'JSON Web Key Use\n\nThe "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Valid values are "enc" and "sig".',
      }),
  })
  .meta({ description: 'Create JSON Web Key Set Request Body' })

export type CreateJsonWebKeySet = z.infer<typeof CreateJsonWebKeySetSchema>

export const CredentialSupportedDraft00Schema = z
  .object({
    cryptographic_binding_methods_supported: z
      .array(z.string())
      .meta({
        description:
          'OpenID Connect Verifiable Credentials Cryptographic Binding Methods Supported\n\nContains a list of cryptographic binding methods supported for signing the proof.',
      })
      .exactOptional(),
    cryptographic_suites_supported: z
      .array(z.string())
      .meta({
        description:
          'OpenID Connect Verifiable Credentials Cryptographic Suites Supported\n\nContains a list of cryptographic suites methods supported for signing the proof.',
      })
      .exactOptional(),
    format: z
      .string()
      .meta({
        description:
          'OpenID Connect Verifiable Credentials Format\n\nContains the format that is supported by this authorization server.',
      })
      .exactOptional(),
    types: z
      .array(z.string())
      .meta({
        description:
          'OpenID Connect Verifiable Credentials Types\n\nContains the types of verifiable credentials supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Includes information about the supported verifiable credentials.' })

export type CredentialSupportedDraft00 = z.infer<typeof CredentialSupportedDraft00Schema>

export const DeviceAuthorizationSchema = z
  .object({
    device_code: z
      .string()
      .meta({
        description: 'The device verification code.',
        examples: ['ory_dc_smldfksmdfkl.mslkmlkmlk'],
      })
      .exactOptional(),
    expires_in: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The lifetime in seconds of the "device_code" and "user_code".',
        examples: [16830],
      })
      .exactOptional(),
    interval: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The minimum amount of time in seconds that the client\nSHOULD wait between polling requests to the token endpoint.  If no\nvalue is provided, clients MUST use 5 as the default.',
        examples: [5],
      })
      .exactOptional(),
    user_code: z
      .string()
      .meta({ description: 'The end-user verification code.', examples: ['AAAAAA'] })
      .exactOptional(),
    verification_uri: z
      .string()
      .meta({
        description:
          'The end-user verification URI on the authorization\nserver.  The URI should be short and easy to remember as end users\nwill be asked to manually type it into their user agent.',
        examples: ['https://auth.ory.sh/tv'],
      })
      .exactOptional(),
    verification_uri_complete: z
      .string()
      .meta({
        description:
          'A verification URI that includes the "user_code" (or\nother information with the same function as the "user_code"),\nwhich is designed for non-textual transmission.',
        examples: ['https://auth.ory.sh/tv?user_code=AAAAAA'],
      })
      .exactOptional(),
  })
  .meta({ description: "# Ory's OAuth 2.0 Device Authorization API" })

export type DeviceAuthorization = z.infer<typeof DeviceAuthorizationSchema>

export const ErrorOAuth2Schema = z
  .object({
    error: z.string().meta({ description: 'Error' }).exactOptional(),
    error_debug: z
      .string()
      .meta({ description: 'Error Debug Information\n\nOnly available in dev mode.' })
      .exactOptional(),
    error_description: z.string().meta({ description: 'Error Description' }).exactOptional(),
    error_hint: z
      .string()
      .meta({
        description: 'Error Hint\n\nHelps the user identify the error cause.',
        examples: ['The redirect URL is not allowed.'],
      })
      .exactOptional(),
    status_code: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'HTTP Status Code', examples: [401] })
      .exactOptional(),
  })
  .meta({ description: 'Error' })

export type ErrorOAuth2 = z.infer<typeof ErrorOAuth2Schema>

export const GenericErrorSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The status code', examples: [404] })
    .exactOptional(),
  debug: z
    .string()
    .meta({
      description:
        'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
      examples: ['SQL field "foo" is not a bool.'],
    })
    .exactOptional(),
  details: z.any().meta({ description: 'Further error details' }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'The error ID\n\nUseful when trying to identify various errors in application logic.',
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: "Error message\n\nThe error's message.",
      examples: ['The resource could not be found'],
    }),
  reason: z
    .string()
    .meta({
      description: 'A human-readable reason for the error',
      examples: ['User with ID 1234 does not exist.'],
    })
    .exactOptional(),
  request: z
    .string()
    .meta({
      description:
        'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
      examples: ['d7ef54b1-ec15-46e6-bccb-524b82c035e6'],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'The status description', examples: ['Not Found'] })
    .exactOptional(),
})

export type GenericError = z.infer<typeof GenericErrorSchema>

export const HealthNotReadyStatusSchema = z.object({
  errors: z
    .record(z.string(), z.string())
    .meta({ description: 'Errors contains a list of errors that caused the not ready status.' })
    .exactOptional(),
})

export type HealthNotReadyStatus = z.infer<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = z.object({
  status: z.string().meta({ description: 'Status always contains "ok".' }).exactOptional(),
})

export type HealthStatus = z.infer<typeof HealthStatusSchema>

export const IntrospectedOAuth2TokenSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          'Active is a boolean indicator of whether or not the presented token\nis currently active.  The specifics of a token\'s "active" state\nwill vary depending on the implementation of the authorization\nserver and the information it keeps about its tokens, but a "true"\nvalue return for the "active" property will generally indicate\nthat a given token has been issued by this authorization server,\nhas not been revoked by the resource owner, and is within its\ngiven time window of validity (e.g., after its issuance time and\nbefore its expiration time).',
      }),
    aud: z
      .array(z.string())
      .meta({ description: "Audience contains a list of the token's intended audiences." })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          'ID is a client identifier for the OAuth 2.0 client that\nrequested this token.',
      })
      .exactOptional(),
    exp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Expires at is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token will expire.',
      })
      .exactOptional(),
    ext: z
      .record(z.string(), z.any())
      .meta({ description: 'Extra is arbitrary data set by the session.' })
      .exactOptional(),
    iat: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Issued at is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token was\noriginally issued.',
      })
      .exactOptional(),
    iss: z
      .string()
      .meta({ description: 'IssuerURL is a string representing the issuer of this token' })
      .exactOptional(),
    nbf: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'NotBefore is an integer timestamp, measured in the number of seconds\nsince January 1 1970 UTC, indicating when this token is not to be\nused before.',
      })
      .exactOptional(),
    obfuscated_subject: z
      .string()
      .meta({
        description:
          'ObfuscatedSubject is set when the subject identifier algorithm was set to "pairwise" during authorization.\nIt is the `sub` value of the ID Token that was issued.',
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          'Scope is a JSON string containing a space-separated list of\nscopes associated with this token.',
      })
      .exactOptional(),
    sub: z
      .string()
      .meta({
        description:
          'Subject of the token, as defined in JWT [RFC7519].\nUsually a machine-readable identifier of the resource owner who\nauthorized this token.',
      })
      .exactOptional(),
    token_type: z
      .string()
      .meta({ description: "TokenType is the introspected token's type, typically `Bearer`." })
      .exactOptional(),
    token_use: z
      .string()
      .meta({
        description:
          "TokenUse is the introspected token's use, for example `access_token` or `refresh_token`.",
      })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description:
          'Username is a human-readable identifier for the resource owner who\nauthorized this token.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Introspection contains an access token's session data as specified by\n[IETF RFC 7662](https://tools.ietf.org/html/rfc7662)",
  })

export type IntrospectedOAuth2Token = z.infer<typeof IntrospectedOAuth2TokenSchema>

export const JsonPatchSchema = z
  .object({
    from: z
      .string()
      .meta({
        description:
          'This field is used together with operation "move" and uses JSON Pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        examples: ['/name'],
      })
      .exactOptional(),
    op: z
      .string()
      .meta({
        description:
          'The operation to be performed. One of "add", "remove", "replace", "move", "copy", or "test".',
        examples: ['replace'],
      }),
    path: z
      .string()
      .meta({
        description:
          'The path to the target path. Uses JSON pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        examples: ['/name'],
      }),
    value: z
      .any()
      .meta({
        description:
          'The value to be used within the operations.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        examples: ['foobar'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A JSONPatch document as defined by RFC 6902' })

export type JsonPatch = z.infer<typeof JsonPatchSchema>

export const JsonPatchDocumentSchema = z
  .array(JsonPatchSchema)
  .meta({ description: 'A JSONPatchDocument request' })

export type JsonPatchDocument = z.infer<typeof JsonPatchDocumentSchema>

export const KeysetPaginationRequestParametersSchema = z
  .object({
    page_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(1000n))
      .default(250n)
      .meta({
        description:
          'Items per Page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      })
      .exactOptional(),
    page_token: z
      .string()
      .meta({
        description:
          'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'For details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  })

export type KeysetPaginationRequestParameters = z.infer<
  typeof KeysetPaginationRequestParametersSchema
>

export const KeysetPaginationResponseHeadersSchema = z
  .object({
    link: z
      .string()
      .meta({
        description:
          'The Link HTTP Header\n\nThe `Link` header contains a comma-delimited list of links to the following pages:\n\nfirst: The first page of results.\nnext: The next page of results.\n\nPages are omitted if they do not exist. For example, if there is no next page, the `next` link is omitted. Examples:\n\n</admin/sessions?page_size=250&page_token={last_item_uuid}; rel="first",/admin/sessions?page_size=250&page_token=>; rel="next"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Link` HTTP header contains multiple links (`first`, `next`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/sessions?page_size=250&page_token=>; rel="first"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  })

export type KeysetPaginationResponseHeaders = z.infer<typeof KeysetPaginationResponseHeadersSchema>

export const NullInt64Schema = z.int().nullable()

export type NullInt64 = z.infer<typeof NullInt64Schema>

export const OAuth2ClientTokenLifespansSchema = z
  .object({
    authorization_code_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
    authorization_code_grant_id_token_lifespan: NullDurationSchema.exactOptional(),
    authorization_code_grant_refresh_token_lifespan: NullDurationSchema.exactOptional(),
    client_credentials_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
    device_authorization_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
    device_authorization_grant_id_token_lifespan: NullDurationSchema.exactOptional(),
    device_authorization_grant_refresh_token_lifespan: NullDurationSchema.exactOptional(),
    implicit_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
    implicit_grant_id_token_lifespan: NullDurationSchema.exactOptional(),
    jwt_bearer_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
    refresh_token_grant_access_token_lifespan: NullDurationSchema.exactOptional(),
    refresh_token_grant_id_token_lifespan: NullDurationSchema.exactOptional(),
    refresh_token_grant_refresh_token_lifespan: NullDurationSchema.exactOptional(),
  })
  .meta({ description: 'Lifespans of different token types issued for this OAuth 2.0 Client.' })

export type OAuth2ClientTokenLifespans = z.infer<typeof OAuth2ClientTokenLifespansSchema>

export const OAuth2ConsentRequestOpenIDConnectContextSchema = z.object({
  acr_values: z
    .array(z.string())
    .meta({
      description:
        'ACRValues is the Authentication AuthorizationContext Class Reference requested in the OAuth 2.0 Authorization request.\nIt is a parameter defined by OpenID Connect and expresses which level of authentication (e.g. 2FA) is required.\n\nOpenID Connect defines it as follows:\n> Requested Authentication AuthorizationContext Class Reference values. Space-separated string that specifies the acr values\nthat the Authorization Server is being requested to use for processing this Authentication Request, with the\nvalues appearing in order of preference. The Authentication AuthorizationContext Class satisfied by the authentication\nperformed is returned as the acr Claim Value, as specified in Section 2. The acr Claim is requested as a\nVoluntary Claim by this parameter.',
    })
    .exactOptional(),
  display: z
    .string()
    .meta({
      description:
        'Display is a string value that specifies how the Authorization Server displays the authentication and consent user interface pages to the End-User.\nThe defined values are:\npage: The Authorization Server SHOULD display the authentication and consent UI consistent with a full User Agent page view. If the display parameter is not specified, this is the default display mode.\npopup: The Authorization Server SHOULD display the authentication and consent UI consistent with a popup User Agent window. The popup User Agent window should be of an appropriate size for a login-focused dialog and should not obscure the entire window that it is popping up over.\ntouch: The Authorization Server SHOULD display the authentication and consent UI consistent with a device that leverages a touch interface.\nwap: The Authorization Server SHOULD display the authentication and consent UI consistent with a "feature phone" type display.\n\nThe Authorization Server MAY also attempt to detect the capabilities of the User Agent and present an appropriate display.',
    })
    .exactOptional(),
  id_token_hint_claims: z
    .record(z.string(), z.any())
    .meta({
      description:
        "IDTokenHintClaims are the claims of the ID Token previously issued by the Authorization Server being passed as a hint about the\nEnd-User's current or past authenticated session with the Client.",
    })
    .exactOptional(),
  login_hint: z
    .string()
    .meta({
      description:
        'LoginHint hints about the login identifier the End-User might use to log in (if necessary).\nThis hint can be used by an RP if it first asks the End-User for their e-mail address (or other identifier)\nand then wants to pass that value as a hint to the discovered authorization service. This value MAY also be a\nphone number in the format specified for the phone_number Claim. The use of this parameter is optional.',
    })
    .exactOptional(),
  ui_locales: z
    .array(z.string())
    .meta({
      description:
        'UILocales is the End-User\'id preferred languages and scripts for the user interface, represented as a\nspace-separated list of BCP47 [RFC5646] language tag values, ordered by preference. For instance, the value\n"fr-CA fr en" represents a preference for French as spoken in Canada, then French (without a region designation),\nfollowed by English (without a region designation). An error SHOULD NOT result if some or all of the requested\nlocales are not supported by the OpenID Provider.',
    })
    .exactOptional(),
})

export type OAuth2ConsentRequestOpenIDConnectContext = z.infer<
  typeof OAuth2ConsentRequestOpenIDConnectContextSchema
>

export const OAuth2ConsentRequestSchema = z.object({
  acr: z
    .string()
    .meta({
      description:
        'ACR represents the Authentication AuthorizationContext Class Reference value for this authentication session. You can use it\nto express that, for example, a user authenticated using two factor authentication.',
    })
    .exactOptional(),
  amr: z
    .array(z.string())
    .meta({
      description:
        'AMR is the Authentication Methods References value for this\nauthentication session. You can use it to specify the method a user used to\nauthenticate. For example, if the acr indicates a user used two factor\nauthentication, the amr can express they used a software-secured key.',
    })
    .exactOptional(),
  challenge: z
    .string()
    .meta({ description: 'Challenge is used to retrieve/accept/deny the consent request.' }),
  client: OAuth2ClientSchema.exactOptional(),
  consent_request_id: z
    .string()
    .meta({ description: 'ConsentRequestID is the ID of the consent request.' })
    .exactOptional(),
  context: JSONRawMessageSchema.exactOptional(),
  login_challenge: z
    .string()
    .meta({
      description:
        'LoginChallenge is the login challenge this consent challenge belongs to. It can be used to associate\na login and consent request in the login & consent app.',
    })
    .exactOptional(),
  login_session_id: z
    .string()
    .meta({
      description:
        'LoginSessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag)\nthis ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false)\nthis will be a new random value. This value is used as the "sid" parameter in the ID Token and in OIDC Front-/Back-\nchannel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
    })
    .exactOptional(),
  oidc_context: OAuth2ConsentRequestOpenIDConnectContextSchema.exactOptional(),
  request_url: z
    .string()
    .meta({
      description:
        'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which\ninitiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but\nmight come in handy if you want to deal with additional request parameters.',
    })
    .exactOptional(),
  requested_access_token_audience: z
    .array(z.string())
    .meta({
      description:
        'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
    })
    .exactOptional(),
  requested_scope: z
    .array(z.string())
    .meta({
      description: 'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
    })
    .exactOptional(),
  skip: z
    .boolean()
    .meta({
      description:
        'Skip, if true, implies that the client has requested the same scopes from the same user previously.\nIf true, you must not ask the user to grant the requested scopes. You must however either allow or deny the\nconsent request using the usual API call.',
    })
    .exactOptional(),
  subject: z
    .string()
    .meta({
      description:
        'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope\nrequested by the OAuth 2.0 client.',
    })
    .exactOptional(),
})

export type OAuth2ConsentRequest = z.infer<typeof OAuth2ConsentRequestSchema>

export const OAuth2ConsentSessionSchema = z
  .object({
    consent_request: OAuth2ConsentRequestSchema.exactOptional(),
    consent_request_id: z
      .string()
      .meta({
        description:
          'ConsentRequestID is the identifier of the consent request that initiated this consent session.',
      })
      .exactOptional(),
    context: JSONRawMessageSchema.exactOptional(),
    grant_access_token_audience: z
      .array(z.string())
      .meta({
        description:
          'Audience Granted\n\nGrantedAudience sets the audience the user authorized the client to use. Should be a subset of `requested_access_token_audience`.',
      })
      .exactOptional(),
    grant_scope: z
      .array(z.string())
      .meta({
        description:
          'Scope Granted\n\nGrantScope sets the scope the user authorized the client to use. Should be a subset of `requested_scope`.',
      })
      .exactOptional(),
    handled_at: NullTime2Schema.exactOptional(),
    remember: z
      .boolean()
      .meta({
        description:
          'Remember Consent\n\nRemember, if set to true, tells ORY Hydra to remember this consent authorization and reuse it if the same\nclient asks the same user for the same, or a subset of, scope.',
      })
      .exactOptional(),
    remember_for: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Remember Consent For\n\nRememberFor sets how long the consent authorization should be remembered for in seconds. If set to `0`, the\nauthorization will be remembered indefinitely.',
      })
      .exactOptional(),
    session: AcceptOAuth2ConsentRequestSessionSchema.exactOptional(),
  })
  .meta({ description: 'A completed OAuth 2.0 Consent Session.' })

export type OAuth2ConsentSession = z.infer<typeof OAuth2ConsentSessionSchema>

export const OAuth2ConsentSessionsSchema = z
  .array(OAuth2ConsentSessionSchema)
  .meta({ description: 'List of OAuth 2.0 Consent Sessions' })

export type OAuth2ConsentSessions = z.infer<typeof OAuth2ConsentSessionsSchema>

export const OAuth2LoginRequestSchema = z.object({
  challenge: z.string().meta({ description: 'ID is the identifier of the login request.' }),
  client: OAuth2ClientSchema,
  oidc_context: OAuth2ConsentRequestOpenIDConnectContextSchema.exactOptional(),
  request_url: z
    .string()
    .meta({
      description:
        'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which\ninitiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but\nmight come in handy if you want to deal with additional request parameters.',
    }),
  requested_access_token_audience: z
    .array(z.string())
    .meta({
      description:
        'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
    })
    .exactOptional(),
  requested_scope: z
    .array(z.string())
    .meta({
      description: 'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
    })
    .exactOptional(),
  session_id: z
    .string()
    .meta({
      description:
        'SessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag)\nthis ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false)\nthis will be a new random value. This value is used as the "sid" parameter in the ID Token and in OIDC Front-/Back-\nchannel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
    })
    .exactOptional(),
  skip: z
    .boolean()
    .meta({
      description:
        'Skip, if true, implies that the client has requested the same scopes from the same user previously.\nIf true, you can skip asking the user to grant the requested scopes, and simply forward the user to the redirect URL.\n\nThis feature allows you to update / set session information.',
    }),
  subject: z
    .string()
    .meta({
      description:
        'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope\nrequested by the OAuth 2.0 client. If this value is set and `skip` is true, you MUST include this subject type\nwhen accepting the login request, or the request will fail.',
    }),
})

export type OAuth2LoginRequest = z.infer<typeof OAuth2LoginRequestSchema>

export const OAuth2LogoutRequestSchema = z.object({
  challenge: z
    .string()
    .meta({ description: 'Challenge is used to retrieve/accept/deny the logout request.' })
    .exactOptional(),
  client: OAuth2ClientSchema.exactOptional(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  request_url: z
    .string()
    .meta({ description: 'RequestURL is the original Logout URL requested.' })
    .exactOptional(),
  requested_at: z.iso.datetime({ offset: true }).exactOptional(),
  rp_initiated: z
    .boolean()
    .meta({
      description:
        'RPInitiated is set to true if the request was initiated by a Relying Party (RP), also known as an OAuth 2.0 Client.',
    })
    .exactOptional(),
  sid: z
    .string()
    .meta({ description: 'SessionID is the login session ID that was requested to log out.' })
    .exactOptional(),
  subject: z
    .string()
    .meta({ description: 'Subject is the user for whom the logout was requested.' })
    .exactOptional(),
})

export type OAuth2LogoutRequest = z.infer<typeof OAuth2LogoutRequestSchema>

export const OAuth2RedirectToSchema = z
  .object({
    redirect_to: z
      .string()
      .meta({
        description:
          "RedirectURL is the URL which you should redirect the user's browser to once the authentication process is completed.",
      }),
  })
  .meta({
    description: 'Contains a redirect URL used to complete a login, consent, or logout request.',
  })

export type OAuth2RedirectTo = z.infer<typeof OAuth2RedirectToSchema>

export const OAuth2TokenExchangeSchema = z
  .object({
    access_token: z
      .string()
      .meta({ description: 'The access token issued by the authorization server.' })
      .exactOptional(),
    expires_in: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The lifetime in seconds of the access token. For\nexample, the value "3600" denotes that the access token will\nexpire in one hour from the time the response was generated.',
      })
      .exactOptional(),
    id_token: z
      .string()
      .meta({ description: 'To retrieve a refresh token request the id_token scope.' })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description:
          'The refresh token, which can be used to obtain new\naccess tokens. To retrieve it add the scope "offline" to your access token request.',
      })
      .exactOptional(),
    scope: z.string().meta({ description: 'The scope of the access token' }).exactOptional(),
    token_type: z.string().meta({ description: 'The type of the token issued' }).exactOptional(),
  })
  .meta({ description: 'OAuth2 Token Exchange Result' })

export type OAuth2TokenExchange = z.infer<typeof OAuth2TokenExchangeSchema>

export const OidcConfigurationSchema = z
  .object({
    authorization_endpoint: z
      .string()
      .meta({
        description: 'OAuth 2.0 Authorization Endpoint URL',
        examples: ['https://playground.ory.sh/ory-hydra/public/oauth2/auth'],
      }),
    backchannel_logout_session_supported: z
      .boolean()
      .meta({
        description:
          'OpenID Connect Back-Channel Logout Session Required\n\nBoolean value specifying whether the OP can pass a sid (session ID) Claim in the Logout Token to identify the RP\nsession with the OP. If supported, the sid Claim is also included in ID Tokens issued by the OP',
      })
      .exactOptional(),
    backchannel_logout_supported: z
      .boolean()
      .meta({
        description:
          'OpenID Connect Back-Channel Logout Supported\n\nBoolean value specifying whether the OP supports back-channel logout, with true indicating support.',
      })
      .exactOptional(),
    claims_parameter_supported: z
      .boolean()
      .meta({
        description:
          'OpenID Connect Claims Parameter Parameter Supported\n\nBoolean value specifying whether the OP supports use of the claims parameter, with true indicating support.',
      })
      .exactOptional(),
    claims_supported: z
      .array(z.string())
      .meta({
        description:
          'OpenID Connect Supported Claims\n\nJSON array containing a list of the Claim Names of the Claims that the OpenID Provider MAY be able to supply\nvalues for. Note that for privacy or other reasons, this might not be an exhaustive list.',
      })
      .exactOptional(),
    code_challenge_methods_supported: z
      .array(z.string())
      .meta({
        description:
          'OAuth 2.0 PKCE Supported Code Challenge Methods\n\nJSON array containing a list of Proof Key for Code Exchange (PKCE) [RFC7636] code challenge methods supported\nby this authorization server.',
      })
      .exactOptional(),
    credentials_endpoint_draft_00: z
      .string()
      .meta({
        description:
          'OpenID Connect Verifiable Credentials Endpoint\n\nContains the URL of the Verifiable Credentials Endpoint.',
      })
      .exactOptional(),
    credentials_supported_draft_00: z
      .array(CredentialSupportedDraft00Schema)
      .meta({
        description:
          'OpenID Connect Verifiable Credentials Supported\n\nJSON array containing a list of the Verifiable Credentials supported by this authorization server.',
      })
      .exactOptional(),
    device_authorization_endpoint: z
      .string()
      .meta({
        description: 'OAuth 2.0 Device Authorization Endpoint URL',
        examples: ['https://playground.ory.sh/ory-hydra/public/oauth2/device/oauth'],
      }),
    end_session_endpoint: z
      .string()
      .meta({
        description:
          'OpenID Connect End-Session Endpoint\n\nURL at the OP to which an RP can perform a redirect to request that the End-User be logged out at the OP.',
      })
      .exactOptional(),
    frontchannel_logout_session_supported: z
      .boolean()
      .meta({
        description:
          'OpenID Connect Front-Channel Logout Session Required\n\nBoolean value specifying whether the OP can pass iss (issuer) and sid (session ID) query parameters to identify\nthe RP session with the OP when the frontchannel_logout_uri is used. If supported, the sid Claim is also\nincluded in ID Tokens issued by the OP.',
      })
      .exactOptional(),
    frontchannel_logout_supported: z
      .boolean()
      .meta({
        description:
          'OpenID Connect Front-Channel Logout Supported\n\nBoolean value specifying whether the OP supports HTTP-based logout, with true indicating support.',
      })
      .exactOptional(),
    grant_types_supported: z
      .array(z.string())
      .meta({
        description:
          'OAuth 2.0 Supported Grant Types\n\nJSON array containing a list of the OAuth 2.0 Grant Type values that this OP supports.',
      })
      .exactOptional(),
    id_token_signed_response_alg: z
      .array(z.string())
      .meta({
        description:
          'OpenID Connect Default ID Token Signing Algorithms\n\nAlgorithm used to sign OpenID Connect ID Tokens.',
      }),
    id_token_signing_alg_values_supported: z
      .array(z.string())
      .meta({
        description:
          'OpenID Connect Supported ID Token Signing Algorithms\n\nJSON array containing a list of the JWS signing algorithms (alg values) supported by the OP for the ID Token\nto encode the Claims in a JWT.',
      }),
    issuer: z
      .string()
      .meta({
        description:
          'OpenID Connect Issuer URL\n\nAn URL using the https scheme with no query or fragment component that the OP asserts as its IssuerURL Identifier.\nIf IssuerURL discovery is supported , this value MUST be identical to the issuer value returned\nby WebFinger. This also MUST be identical to the iss Claim value in ID Tokens issued from this IssuerURL.',
        examples: ['https://playground.ory.sh/ory-hydra/public/'],
      }),
    jwks_uri: z
      .string()
      .meta({
        description:
          "OpenID Connect Well-Known JSON Web Keys URL\n\nURL of the OP's JSON Web Key Set [JWK] document. This contains the signing key(s) the RP uses to validate\nsignatures from the OP. The JWK Set MAY also contain the Server's encryption key(s), which are used by RPs\nto encrypt requests to the Server. When both signing and encryption keys are made available, a use (Key Use)\nparameter value is REQUIRED for all keys in the referenced JWK Set to indicate each key's intended usage.\nAlthough some algorithms allow the same key to be used for both signatures and encryption, doing so is\nNOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used to provide X.509 representations of\nkeys provided. When used, the bare key values MUST still be present and MUST match those in the certificate.",
        examples: ['https://{slug}.projects.oryapis.com/.well-known/jwks.json'],
      }),
    registration_endpoint: z
      .string()
      .meta({
        description: 'OpenID Connect Dynamic Client Registration Endpoint URL',
        examples: ['https://playground.ory.sh/ory-hydra/admin/client'],
      })
      .exactOptional(),
    request_object_signing_alg_values_supported: z
      .array(z.string())
      .meta({
        description:
          'OpenID Connect Supported Request Object Signing Algorithms\n\nJSON array containing a list of the JWS signing algorithms (alg values) supported by the OP for Request Objects,\nwhich are described in Section 6.1 of OpenID Connect Core 1.0 [OpenID.Core]. These algorithms are used both when\nthe Request Object is passed by value (using the request parameter) and when it is passed by reference\n(using the request_uri parameter).',
      })
      .exactOptional(),
    request_parameter_supported: z
      .boolean()
      .meta({
        description:
          'OpenID Connect Request Parameter Supported\n\nBoolean value specifying whether the OP supports use of the request parameter, with true indicating support.',
      })
      .exactOptional(),
    request_uri_parameter_supported: z
      .boolean()
      .meta({
        description:
          'OpenID Connect Request URI Parameter Supported\n\nBoolean value specifying whether the OP supports use of the request_uri parameter, with true indicating support.',
      })
      .exactOptional(),
    require_request_uri_registration: z
      .boolean()
      .meta({
        description:
          'OpenID Connect Requires Request URI Registration\n\nBoolean value specifying whether the OP requires any request_uri values used to be pre-registered\nusing the request_uris registration parameter.',
      })
      .exactOptional(),
    response_modes_supported: z
      .array(z.string())
      .meta({
        description:
          'OAuth 2.0 Supported Response Modes\n\nJSON array containing a list of the OAuth 2.0 response_mode values that this OP supports.',
      })
      .exactOptional(),
    response_types_supported: z
      .array(z.string())
      .meta({
        description:
          'OAuth 2.0 Supported Response Types\n\nJSON array containing a list of the OAuth 2.0 response_type values that this OP supports. Dynamic OpenID\nProviders MUST support the code, id_token, and the token id_token Response Type values.',
      }),
    revocation_endpoint: z
      .string()
      .meta({
        description:
          "OAuth 2.0 Token Revocation URL\n\nURL of the authorization server's OAuth 2.0 revocation endpoint.",
      })
      .exactOptional(),
    scopes_supported: z
      .array(z.string())
      .meta({
        description:
          'OAuth 2.0 Supported Scope Values\n\nJSON array containing a list of the OAuth 2.0 [RFC6749] scope values that this server supports. The server MUST\nsupport the openid scope value. Servers MAY choose not to advertise some supported scope values even when this parameter is used',
      })
      .exactOptional(),
    subject_types_supported: z
      .array(z.string())
      .meta({
        description:
          'OpenID Connect Supported Subject Types\n\nJSON array containing a list of the Subject Identifier types that this OP supports. Valid types include\npairwise and public.',
      }),
    token_endpoint: z
      .string()
      .meta({
        description: 'OAuth 2.0 Token Endpoint URL',
        examples: ['https://playground.ory.sh/ory-hydra/public/oauth2/token'],
      }),
    token_endpoint_auth_methods_supported: z
      .array(z.string())
      .meta({
        description:
          'OAuth 2.0 Supported Client Authentication Methods\n\nJSON array containing a list of Client Authentication methods supported by this Token Endpoint. The options are\nclient_secret_post, client_secret_basic, client_secret_jwt, and private_key_jwt, as described in Section 9 of OpenID Connect Core 1.0',
      })
      .exactOptional(),
    userinfo_endpoint: z
      .string()
      .meta({ description: "OpenID Connect Userinfo URL\n\nURL of the OP's UserInfo Endpoint." })
      .exactOptional(),
    userinfo_signed_response_alg: z
      .array(z.string())
      .meta({
        description:
          'OpenID Connect User Userinfo Signing Algorithm\n\nAlgorithm used to sign OpenID Connect Userinfo Responses.',
      }),
    userinfo_signing_alg_values_supported: z
      .array(z.string())
      .meta({
        description:
          'OpenID Connect Supported Userinfo Signing Algorithm\n\nJSON array containing a list of the JWS [JWS] signing algorithms (alg values) [JWA] supported by the UserInfo Endpoint to encode the Claims in a JWT [JWT].',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Includes links to several endpoints (for example `/oauth2/token`) and exposes information on supported signature algorithms\namong others.',
  })

export type OidcConfiguration = z.infer<typeof OidcConfigurationSchema>

export const OidcUserInfoSchema = z
  .object({
    birthdate: z
      .string()
      .meta({
        description:
          "End-User's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format. The year MAY be 0000, indicating that it is omitted. To represent only the year, YYYY format is allowed. Note that depending on the underlying platform's date related function, providing just year can result in varying month and day, so the implementers need to take this factor into account to correctly process the dates.",
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          "End-User's preferred e-mail address. Its value MUST conform to the RFC 5322 [RFC5322] addr-spec syntax. The RP MUST NOT rely upon this value being unique, as discussed in Section 5.7.",
      })
      .exactOptional(),
    email_verified: z
      .boolean()
      .meta({
        description:
          "True if the End-User's e-mail address has been verified; otherwise false. When this Claim Value is true, this means that the OP took affirmative steps to ensure that this e-mail address was controlled by the End-User at the time the verification was performed. The means by which an e-mail address is verified is context-specific, and dependent upon the trust framework or contractual agreements within which the parties are operating.",
      })
      .exactOptional(),
    family_name: z
      .string()
      .meta({
        description:
          'Surname(s) or last name(s) of the End-User. Note that in some cultures, people can have multiple family names or no family name; all can be present, with the names being separated by space characters.',
      })
      .exactOptional(),
    gender: z
      .string()
      .meta({
        description:
          "End-User's gender. Values defined by this specification are female and male. Other values MAY be used when neither of the defined values are applicable.",
      })
      .exactOptional(),
    given_name: z
      .string()
      .meta({
        description:
          'Given name(s) or first name(s) of the End-User. Note that in some cultures, people can have multiple given names; all can be present, with the names being separated by space characters.',
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          "End-User's locale, represented as a BCP47 [RFC5646] language tag. This is typically an ISO 639-1 Alpha-2 [ISO639‑1] language code in lowercase and an ISO 3166-1 Alpha-2 [ISO3166‑1] country code in uppercase, separated by a dash. For example, en-US or fr-CA. As a compatibility note, some implementations have used an underscore as the separator rather than a dash, for example, en_US; Relying Parties MAY choose to accept this locale syntax as well.",
      })
      .exactOptional(),
    middle_name: z
      .string()
      .meta({
        description:
          'Middle name(s) of the End-User. Note that in some cultures, people can have multiple middle names; all can be present, with the names being separated by space characters. Also note that in some cultures, middle names are not used.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "End-User's full name in displayable form including all name parts, possibly including titles and suffixes, ordered according to the End-User's locale and preferences.",
      })
      .exactOptional(),
    nickname: z
      .string()
      .meta({
        description:
          'Casual name of the End-User that may or may not be the same as the given_name. For instance, a nickname value of Mike might be returned alongside a given_name value of Michael.',
      })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({
        description:
          "End-User's preferred telephone number. E.164 [E.164] is RECOMMENDED as the format of this Claim, for example, +1 (425) 555-1212 or +56 (2) 687 2400. If the phone number contains an extension, it is RECOMMENDED that the extension be represented using the RFC 3966 [RFC3966] extension syntax, for example, +1 (604) 555-1234;ext=5678.",
      })
      .exactOptional(),
    phone_number_verified: z
      .boolean()
      .meta({
        description:
          "True if the End-User's phone number has been verified; otherwise false. When this Claim Value is true, this means that the OP took affirmative steps to ensure that this phone number was controlled by the End-User at the time the verification was performed. The means by which a phone number is verified is context-specific, and dependent upon the trust framework or contractual agreements within which the parties are operating. When true, the phone_number Claim MUST be in E.164 format and any extensions MUST be represented in RFC 3966 format.",
      })
      .exactOptional(),
    picture: z
      .string()
      .meta({
        description:
          "URL of the End-User's profile picture. This URL MUST refer to an image file (for example, a PNG, JPEG, or GIF image file), rather than to a Web page containing an image. Note that this URL SHOULD specifically reference a profile photo of the End-User suitable for displaying when describing the End-User, rather than an arbitrary photo taken by the End-User.",
      })
      .exactOptional(),
    preferred_username: z
      .string()
      .meta({
        description:
          'Non-unique shorthand name by which the End-User wishes to be referred to at the RP, such as janedoe or j.doe. This value MAY be any valid JSON string including special characters such as @, /, or whitespace.',
      })
      .exactOptional(),
    profile: z
      .string()
      .meta({
        description:
          "URL of the End-User's profile page. The contents of this Web page SHOULD be about the End-User.",
      })
      .exactOptional(),
    sub: z
      .string()
      .meta({ description: 'Subject - Identifier for the End-User at the IssuerURL.' })
      .exactOptional(),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "Time the End-User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
      })
      .exactOptional(),
    website: z
      .string()
      .meta({
        description:
          "URL of the End-User's Web page or blog. This Web page SHOULD contain information published by the End-User or an organization that the End-User is affiliated with.",
      })
      .exactOptional(),
    zoneinfo: z
      .string()
      .meta({
        description:
          "String from zoneinfo [zoneinfo] time zone database representing the End-User's time zone. For example, Europe/Paris or America/Los_Angeles.",
      })
      .exactOptional(),
  })
  .meta({ description: 'OpenID Connect Userinfo' })

export type OidcUserInfo = z.infer<typeof OidcUserInfoSchema>

export const RejectOAuth2RequestSchema = z.object({
  error: z
    .string()
    .meta({
      description:
        'The error should follow the OAuth2 error format (e.g. `invalid_request`, `login_required`).\n\nDefaults to `request_denied`.',
    })
    .exactOptional(),
  error_debug: z
    .string()
    .meta({
      description:
        'Debug contains information to help resolve the problem as a developer. Usually not exposed\nto the public but only in the server logs.',
    })
    .exactOptional(),
  error_description: z
    .string()
    .meta({ description: 'Description of the error in a human readable format.' })
    .exactOptional(),
  error_hint: z.string().meta({ description: 'Hint to help resolve the error.' }).exactOptional(),
  status_code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Represents the HTTP status code of the error (e.g. 401 or 403)\n\nDefaults to 400',
    })
    .exactOptional(),
})

export type RejectOAuth2Request = z.infer<typeof RejectOAuth2RequestSchema>

export const TokenPaginationSchema = z.object({
  page_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(1000n))
    .default(250n)
    .meta({
      description:
        'Items per page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    })
    .exactOptional(),
  page_token: z
    .string()
    .meta({
      description:
        'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    })
    .exactOptional(),
})

export type TokenPagination = z.infer<typeof TokenPaginationSchema>

export const TokenPaginationHeadersSchema = z.object({
  link: z
    .string()
    .meta({
      description:
        'The link header contains pagination links.\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).\n\nin: header',
    })
    .exactOptional(),
  'x-total-count': z
    .string()
    .meta({ description: 'The total number of clients.\n\nin: header' })
    .exactOptional(),
})

export type TokenPaginationHeaders = z.infer<typeof TokenPaginationHeadersSchema>

export const TokenPaginationRequestParametersSchema = z
  .object({
    page_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(500n))
      .default(250n)
      .meta({
        description:
          'Items per Page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      })
      .exactOptional(),
    page_token: z
      .string()
      .meta({
        description:
          'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Link` HTTP header contains multiple links (`first`, `next`, `last`, `previous`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/clients?page_size={limit}&page_token={offset}>; rel="{page}"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  })

export type TokenPaginationRequestParameters = z.infer<
  typeof TokenPaginationRequestParametersSchema
>

export const TokenPaginationResponseHeadersSchema = z
  .object({
    link: z
      .string()
      .meta({
        description:
          'The Link HTTP Header\n\nThe `Link` header contains a comma-delimited list of links to the following pages:\n\nfirst: The first page of results.\nnext: The next page of results.\nprev: The previous page of results.\nlast: The last page of results.\n\nPages are omitted if they do not exist. For example, if there is no next page, the `next` link is omitted. Examples:\n\n</clients?page_size=5&page_token=0>; rel="first",</clients?page_size=5&page_token=15>; rel="next",</clients?page_size=5&page_token=5>; rel="prev",</clients?page_size=5&page_token=20>; rel="last"',
      })
      .exactOptional(),
    'x-total-count': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The X-Total-Count HTTP Header\n\nThe `X-Total-Count` header contains the total number of items in the collection.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Link` HTTP header contains multiple links (`first`, `next`, `last`, `previous`) formatted as:\n`<https://{project-slug}.projects.oryapis.com/admin/clients?page_size={limit}&page_token={offset}>; rel="{page}"`\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  })

export type TokenPaginationResponseHeaders = z.infer<typeof TokenPaginationResponseHeadersSchema>

export const TrustOAuth2JwtGrantIssuerSchema = z
  .object({
    allow_any_subject: z
      .boolean()
      .meta({
        description:
          'The "allow_any_subject" indicates that the issuer is allowed to have any principal as the subject of the JWT.',
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The "expires_at" indicates, when grant will expire, so we will reject assertion from "issuer" targeting "subject".',
      }),
    issuer: z
      .string()
      .meta({
        description:
          'The "issuer" identifies the principal that issued the JWT assertion (same as "iss" claim in JWT).',
        examples: ['https://jwt-idp.example.com'],
      }),
    jwk: JsonWebKeySchema,
    scope: z
      .array(z.string())
      .meta({
        description:
          'The "scope" contains list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749])',
        examples: [['openid', 'offline']],
      }),
    subject: z
      .string()
      .meta({
        description: 'The "subject" identifies the principal that is the subject of the JWT.',
        examples: ['mike@example.com'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Trust OAuth2 JWT Bearer Grant Type Issuer Request Body' })

export type TrustOAuth2JwtGrantIssuer = z.infer<typeof TrustOAuth2JwtGrantIssuerSchema>

export const TrustedOAuth2JwtGrantJsonWebKeySchema = z
  .object({
    kid: z
      .string()
      .meta({
        description: 'The "key_id" is key unique identifier (same as kid header in jws/jwt).',
        examples: ['123e4567-e89b-12d3-a456-426655440000'],
      })
      .exactOptional(),
    set: z
      .string()
      .meta({
        description:
          'The "set" is basically a name for a group(set) of keys. Will be the same as "issuer" in grant.',
        examples: ['https://jwt-idp.example.com'],
      })
      .exactOptional(),
  })
  .meta({ description: 'OAuth2 JWT Bearer Grant Type Issuer Trusted JSON Web Key' })

export type TrustedOAuth2JwtGrantJsonWebKey = z.infer<typeof TrustedOAuth2JwtGrantJsonWebKeySchema>

export const TrustedOAuth2JwtGrantIssuerSchema = z
  .object({
    allow_any_subject: z
      .boolean()
      .meta({
        description:
          'The "allow_any_subject" indicates that the issuer is allowed to have any principal as the subject of the JWT.',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The "created_at" indicates, when grant was created.' })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The "expires_at" indicates, when grant will expire, so we will reject assertion from "issuer" targeting "subject".',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['9edc811f-4e28-453c-9b46-4de65f00217f'] })
      .exactOptional(),
    issuer: z
      .string()
      .meta({
        description:
          'The "issuer" identifies the principal that issued the JWT assertion (same as "iss" claim in JWT).',
        examples: ['https://jwt-idp.example.com'],
      })
      .exactOptional(),
    public_key: TrustedOAuth2JwtGrantJsonWebKeySchema.exactOptional(),
    scope: z
      .array(z.string())
      .meta({
        description:
          'The "scope" contains list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749])',
        examples: [['openid', 'offline']],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description: 'The "subject" identifies the principal that is the subject of the JWT.',
        examples: ['mike@example.com'],
      })
      .exactOptional(),
  })
  .meta({ description: 'OAuth2 JWT Bearer Grant Type Issuer Trust Relationship' })

export type TrustedOAuth2JwtGrantIssuer = z.infer<typeof TrustedOAuth2JwtGrantIssuerSchema>

export const TrustedOAuth2JwtGrantIssuersSchema = z
  .array(TrustedOAuth2JwtGrantIssuerSchema)
  .meta({ description: 'OAuth2 JWT Bearer Grant Type Issuer Trust Relationships' })

export type TrustedOAuth2JwtGrantIssuers = z.infer<typeof TrustedOAuth2JwtGrantIssuersSchema>

export const UnexpectedErrorSchema = z.string()

export type UnexpectedError = z.infer<typeof UnexpectedErrorSchema>

export const VerifiableCredentialPrimingResponseSchema = z.object({
  c_nonce: z.string().exactOptional(),
  c_nonce_expires_in: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  error: z.string().exactOptional(),
  error_debug: z.string().exactOptional(),
  error_description: z.string().exactOptional(),
  error_hint: z.string().exactOptional(),
  format: z.string().exactOptional(),
  status_code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type VerifiableCredentialPrimingResponse = z.infer<
  typeof VerifiableCredentialPrimingResponseSchema
>

export const VerifiableCredentialResponseSchema = z.object({
  credential_draft_00: z.string().exactOptional(),
  format: z.string().exactOptional(),
})

export type VerifiableCredentialResponse = z.infer<typeof VerifiableCredentialResponseSchema>

export const VerifyUserCodeRequestSchema = z.object({
  client: OAuth2ClientSchema.exactOptional(),
  device_code_request_id: z.string().exactOptional(),
  request_url: z
    .string()
    .meta({ description: 'RequestURL is the original Device Authorization URL requested.' })
    .exactOptional(),
  requested_access_token_audience: z
    .array(z.string())
    .meta({
      description:
        'RequestedAudience contains the access token audience as requested by the OAuth 2.0 Client.',
    })
    .exactOptional(),
  requested_scope: z
    .array(z.string())
    .meta({
      description: 'RequestedScope contains the OAuth 2.0 Scope requested by the OAuth 2.0 Client.',
    })
    .exactOptional(),
})

export type VerifyUserCodeRequest = z.infer<typeof VerifyUserCodeRequestSchema>

export const VersionSchema = z.object({
  version: z.string().meta({ description: "Version is the service's version." }).exactOptional(),
})

export type Version = z.infer<typeof VersionSchema>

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
  content: { 'application/json': { schema: z.array(OAuth2ClientSchema) } },
  description: 'Paginated OAuth2 Client List Response',
}

export const getWellKnownJwksJsonHandler = defineHandler({ response: JsonWebKeySetSchema })

export const getWellKnownOpenidConfigurationHandler = defineHandler({
  response: OidcConfigurationSchema,
})

export const getAdminClientsHandler = defineHandler({
  query: z.object({
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(250n).exactOptional(),
    page_token: z.string().exactOptional(),
    client_name: z.string().exactOptional(),
    owner: z.string().exactOptional(),
  }),
  response: z.array(OAuth2ClientSchema),
})

export const postAdminClientsHandler = defineHandler({
  json: OAuth2ClientSchema,
  response: OAuth2ClientSchema,
})

export const getAdminClientsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: OAuth2ClientSchema,
})

export const putAdminClientsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OAuth2ClientSchema,
  response: OAuth2ClientSchema,
})

export const deleteAdminClientsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchAdminClientsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: JsonPatchDocumentSchema,
  response: OAuth2ClientSchema,
})

export const putAdminClientsIdLifespansHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OAuth2ClientTokenLifespansSchema,
  response: OAuth2ClientSchema,
})

export const postAdminClientsIdSecretsRotateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: OAuth2ClientSchema,
})

export const deleteAdminClientsIdSecretsRotateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: OAuth2ClientSchema,
})

export const getAdminKeysSetHandler = defineHandler({
  param: z.object({ set: z.string() }),
  response: JsonWebKeySetSchema,
})

export const putAdminKeysSetHandler = defineHandler({
  param: z.object({ set: z.string() }),
  json: JsonWebKeySetSchema,
  response: JsonWebKeySetSchema,
})

export const postAdminKeysSetHandler = defineHandler({
  param: z.object({ set: z.string() }),
  json: CreateJsonWebKeySetSchema,
  response: JsonWebKeySetSchema,
})

export const deleteAdminKeysSetHandler = defineHandler({ param: z.object({ set: z.string() }) })

export const getAdminKeysSetKidHandler = defineHandler({
  param: z.object({ set: z.string(), kid: z.string() }),
  response: JsonWebKeySetSchema,
})

export const putAdminKeysSetKidHandler = defineHandler({
  param: z.object({ set: z.string(), kid: z.string() }),
  json: JsonWebKeySchema,
  response: JsonWebKeySchema,
})

export const deleteAdminKeysSetKidHandler = defineHandler({
  param: z.object({ set: z.string(), kid: z.string() }),
})

export const getAdminOauth2AuthRequestsConsentHandler = defineHandler({
  query: z.object({ consent_challenge: z.string() }),
  response: OAuth2ConsentRequestSchema,
})

export const putAdminOauth2AuthRequestsConsentAcceptHandler = defineHandler({
  query: z.object({ consent_challenge: z.string() }),
  json: AcceptOAuth2ConsentRequestSchema,
  response: OAuth2RedirectToSchema,
})

export const putAdminOauth2AuthRequestsConsentRejectHandler = defineHandler({
  query: z.object({ consent_challenge: z.string() }),
  json: RejectOAuth2RequestSchema,
  response: OAuth2RedirectToSchema,
})

export const putAdminOauth2AuthRequestsDeviceAcceptHandler = defineHandler({
  query: z.object({ device_challenge: z.string() }),
  json: AcceptDeviceUserCodeRequestSchema,
  response: OAuth2RedirectToSchema,
})

export const getAdminOauth2AuthRequestsLoginHandler = defineHandler({
  query: z.object({ login_challenge: z.string() }),
  response: OAuth2LoginRequestSchema,
})

export const putAdminOauth2AuthRequestsLoginAcceptHandler = defineHandler({
  query: z.object({ login_challenge: z.string() }),
  json: AcceptOAuth2LoginRequestSchema,
  response: OAuth2RedirectToSchema,
})

export const putAdminOauth2AuthRequestsLoginRejectHandler = defineHandler({
  query: z.object({ login_challenge: z.string() }),
  json: RejectOAuth2RequestSchema,
  response: OAuth2RedirectToSchema,
})

export const getAdminOauth2AuthRequestsLogoutHandler = defineHandler({
  query: z.object({ logout_challenge: z.string() }),
  response: OAuth2LogoutRequestSchema,
})

export const putAdminOauth2AuthRequestsLogoutAcceptHandler = defineHandler({
  query: z.object({ logout_challenge: z.string() }),
  response: OAuth2RedirectToSchema,
})

export const putAdminOauth2AuthRequestsLogoutRejectHandler = defineHandler({
  query: z.object({ logout_challenge: z.string() }),
})

export const getAdminOauth2AuthSessionsConsentHandler = defineHandler({
  query: z.object({
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).default(250n).exactOptional(),
    page_token: z.string().exactOptional(),
    subject: z.string(),
    login_session_id: z.string().exactOptional(),
  }),
  response: OAuth2ConsentSessionsSchema,
})

export const deleteAdminOauth2AuthSessionsConsentHandler = defineHandler({
  query: z.object({
    subject: z.string().exactOptional(),
    client: z.string().exactOptional(),
    consent_request_id: z.string().exactOptional(),
    all: z.stringbool().exactOptional(),
  }),
})

export const deleteAdminOauth2AuthSessionsLoginHandler = defineHandler({
  query: z.object({ subject: z.string().exactOptional(), sid: z.string().exactOptional() }),
})

export const postAdminOauth2IntrospectHandler = defineHandler({
  form: z.object({
    scope: z
      .string()
      .meta({
        description:
          'An optional, space separated list of required scopes. If the access token was not granted one of the\nscopes, the result of active will be false.',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'The string value of the token. For access tokens, this\nis the "access_token" value returned from the token endpoint\ndefined in OAuth 2.0. For refresh tokens, this is the "refresh_token"\nvalue returned.',
      }),
  }),
  response: IntrospectedOAuth2TokenSchema,
})

export const deleteAdminOauth2TokensHandler = defineHandler({
  query: z.object({ client_id: z.string() }),
})

export const getAdminTrustGrantsJwtBearerIssuersHandler = defineHandler({
  query: z.object({
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(250n).exactOptional(),
    page_token: z.string().exactOptional(),
    issuer: z.string().exactOptional(),
  }),
  response: TrustedOAuth2JwtGrantIssuersSchema,
})

export const postAdminTrustGrantsJwtBearerIssuersHandler = defineHandler({
  json: TrustOAuth2JwtGrantIssuerSchema,
  response: TrustedOAuth2JwtGrantIssuerSchema,
})

export const getAdminTrustGrantsJwtBearerIssuersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TrustedOAuth2JwtGrantIssuerSchema,
})

export const deleteAdminTrustGrantsJwtBearerIssuersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postCredentialsHandler = defineHandler({
  json: CreateVerifiableCredentialRequestBodySchema,
  response: VerifiableCredentialResponseSchema,
})

export const getHealthAliveHandler = defineHandler({ response: HealthStatusSchema })

export const getHealthReadyHandler = defineHandler({
  response: z.object({ status: z.string().meta({ description: 'Always "ok".' }).exactOptional() }),
})

export const getOauth2AuthHandler = defineHandler({})

export const postOauth2DeviceAuthHandler = defineHandler({ response: DeviceAuthorizationSchema })

export const getOauth2DeviceVerifyHandler = defineHandler({})

export const postOauth2RegisterHandler = defineHandler({
  json: OAuth2ClientSchema,
  response: OAuth2ClientSchema,
})

export const getOauth2RegisterIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: OAuth2ClientSchema,
})

export const putOauth2RegisterIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: OAuth2ClientSchema,
  response: OAuth2ClientSchema,
})

export const deleteOauth2RegisterIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const postOauth2RevokeHandler = defineHandler({
  form: z.object({
    client_id: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
    token: z.string(),
  }),
})

export const getOauth2SessionsLogoutHandler = defineHandler({})

export const postOauth2TokenHandler = defineHandler({
  form: z.object({
    client_id: z.string().exactOptional(),
    code: z.string().exactOptional(),
    grant_type: z.string(),
    redirect_uri: z.string().exactOptional(),
    refresh_token: z.string().exactOptional(),
  }),
  response: OAuth2TokenExchangeSchema,
})

export const getUserinfoHandler = defineHandler({ response: OidcUserInfoSchema })

export const getVersionHandler = defineHandler({
  response: z.object({
    version: z.string().meta({ description: 'The version of Ory Hydra.' }).exactOptional(),
  }),
})
