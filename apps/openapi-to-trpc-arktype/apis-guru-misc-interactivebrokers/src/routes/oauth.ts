import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      type({
        'oauth_consumer_key?': type('string').describe(
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
        ),
        'oauth_nonce?': type('string').describe(
          'A random string uniquely generated for each request.',
        ),
        'oauth_signature?': type('string').describe(
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
        ),
        'oauth_signature_method?': type('string').describe(
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
        ),
        'oauth_timestamp?': type('string').describe(
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
        ),
        'oauth_token?': type('string').describe(
          'The request token obtained from IB via /request_token.',
        ),
        'oauth_verifier?': type('string').describe(
          'The verification code received from IB after the user has granted authorization.',
        ),
      }),
    )
    .output(type({ 'oauth_token?': 'string', 'oauth_token_secret?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthLiveSessionToken: t.procedure
    .input(
      type({
        'diffie_hellman_challenge?': type('string').describe(
          'Challenge value calculated using the Diffie-Hellman prime and generated provided during the registration process. See the "OAuth at Interactive Brokers" document for more details. \n',
        ),
        'oauth_consumer_key?': type('string').describe(
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
        ),
        'oauth_nonce?': type('string').describe(
          'A random string uniquely generated for each request.',
        ),
        'oauth_signature?': type('string').describe(
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
        ),
        'oauth_signature_method?': type('string').describe(
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
        ),
        'oauth_timestamp?': type('string').describe(
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
        ),
        'oauth_token?': type('string').describe(
          'The request token obtained from IB via /request_token.',
        ),
      }),
    )
    .output(
      type({ 'diffie_hellman_response?': 'string', 'live_session_token_signature?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRequestToken: t.procedure
    .input(
      type({
        'oauth_callback?': type('string').describe(
          "An absolute URL to which IB will redirect the user. This URL is provided by the consumer during registration. This parameter must be set to 'oob'.  ",
        ),
        'oauth_consumer_key?': type('string').describe(
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
        ),
        'oauth_nonce?': type('string').describe(
          'A random string uniquely generated for each request.',
        ),
        'oauth_signature?': type('string').describe(
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
        ),
        'oauth_signature_method?': type('string').describe(
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
        ),
        'oauth_timestamp?': type('string').describe(
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
        ),
      }),
    )
    .output(type({ 'oauth_token?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
