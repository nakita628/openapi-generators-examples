import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    describeRoute({
      description:
        'Obtain an access token using the request token and the verification code you received after the user provided authorization. See section 6.3 of the OAuth v1.0a specification for more details. \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    oauth_token: Schema.optionalKey(Schema.String),
                    oauth_token_secret: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Access token and token secret',
        },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Obtain a access token',
      tags: ['OAuth'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
            }),
          ),
          oauth_nonce: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A random string uniquely generated for each request.',
            }),
          ),
          oauth_signature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
            }),
          ),
          oauth_signature_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
            }),
          ),
          oauth_timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
            }),
          ),
          oauth_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The request token obtained from IB via /request_token.',
            }),
          ),
          oauth_verifier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The verification code received from IB after the user has granted authorization.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/live_session_token',
    describeRoute({
      description:
        'In order to access protected IB resources, a live session token is required. This endpoint allows consumers to obtain a live session token to access these resources using an OAuth access token and the Diffie-Hellman prime and generator supplied during the registration process.\nNote this is an additional IB-specific step, and not part of the OAuth v1.0a specification. Please refer to the "OAuth at Interactive Brokers" document for more details.  https://www.interactivebrokers.com/webtradingapi/oauth.pdf\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    diffie_hellman_response: Schema.optionalKey(Schema.String),
                    live_session_token_signature: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'DH response',
        },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Obtain a live session token',
      tags: ['OAuth'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          diffie_hellman_challenge: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Challenge value calculated using the Diffie-Hellman prime and generated provided during the registration process. See the "OAuth at Interactive Brokers" document for more details. \n',
            }),
          ),
          oauth_consumer_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
            }),
          ),
          oauth_nonce: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A random string uniquely generated for each request.',
            }),
          ),
          oauth_signature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
            }),
          ),
          oauth_signature_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
            }),
          ),
          oauth_timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
            }),
          ),
          oauth_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The request token obtained from IB via /request_token.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token',
    describeRoute({
      description:
        'Obtain a request token. See section 6.1 of the OAuth v1.0a specification for more information. http://oauth.net/core/1.0a/#auth_step1\n\nNote we do not return an oauth_token_secret in the response as we are using RSA signatures rather than PLAINTEXT authentication. \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ oauth_token: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'OAuth token',
        },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Obtain a request token',
      tags: ['OAuth'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_callback: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "An absolute URL to which IB will redirect the user. This URL is provided by the consumer during registration. This parameter must be set to 'oob'.  ",
            }),
          ),
          oauth_consumer_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
            }),
          ),
          oauth_nonce: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A random string uniquely generated for each request.',
            }),
          ),
          oauth_signature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
            }),
          ),
          oauth_signature_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
            }),
          ),
          oauth_timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
