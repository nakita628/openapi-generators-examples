import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  postOauthAccess_tokenBody: t.Object({
    oauth_consumer_key: t.Optional(
      t.String({
        description:
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
      }),
    ),
    oauth_nonce: t.Optional(
      t.String({ description: 'A random string uniquely generated for each request.' }),
    ),
    oauth_signature: t.Optional(
      t.String({
        description:
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
      }),
    ),
    oauth_signature_method: t.Optional(
      t.String({
        description:
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
      }),
    ),
    oauth_timestamp: t.Optional(
      t.String({
        description:
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
      }),
    ),
    oauth_token: t.Optional(
      t.String({ description: 'The request token obtained from IB via /request_token.' }),
    ),
    oauth_verifier: t.Optional(
      t.String({
        description:
          'The verification code received from IB after the user has granted authorization.',
      }),
    ),
  }),
  postOauthAccess_tokenResponse200: t.Object({
    oauth_token: t.Optional(t.String()),
    oauth_token_secret: t.Optional(t.String()),
  }),
  postOauthLive_session_tokenBody: t.Object({
    diffie_hellman_challenge: t.Optional(
      t.String({
        description:
          'Challenge value calculated using the Diffie-Hellman prime and generated provided during the registration process. See the "OAuth at Interactive Brokers" document for more details. \n',
      }),
    ),
    oauth_consumer_key: t.Optional(
      t.String({
        description:
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
      }),
    ),
    oauth_nonce: t.Optional(
      t.String({ description: 'A random string uniquely generated for each request.' }),
    ),
    oauth_signature: t.Optional(
      t.String({
        description:
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
      }),
    ),
    oauth_signature_method: t.Optional(
      t.String({
        description:
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
      }),
    ),
    oauth_timestamp: t.Optional(
      t.String({
        description:
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
      }),
    ),
    oauth_token: t.Optional(
      t.String({ description: 'The request token obtained from IB via /request_token.' }),
    ),
  }),
  postOauthLive_session_tokenResponse200: t.Object({
    diffie_hellman_response: t.Optional(t.String()),
    live_session_token_signature: t.Optional(t.String()),
  }),
  postOauthRequest_tokenBody: t.Object({
    oauth_callback: t.Optional(
      t.String({
        description:
          "An absolute URL to which IB will redirect the user. This URL is provided by the consumer during registration. This parameter must be set to 'oob'.  ",
      }),
    ),
    oauth_consumer_key: t.Optional(
      t.String({
        description:
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
      }),
    ),
    oauth_nonce: t.Optional(
      t.String({ description: 'A random string uniquely generated for each request.' }),
    ),
    oauth_signature: t.Optional(
      t.String({
        description:
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
      }),
    ),
    oauth_signature_method: t.Optional(
      t.String({
        description:
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
      }),
    ),
    oauth_timestamp: t.Optional(
      t.String({
        description:
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
      }),
    ),
  }),
  postOauthRequest_tokenResponse200: t.Object({ oauth_token: t.Optional(t.String()) }),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
