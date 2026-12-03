import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const oauthHandler = new Hono()
  .get(
    '/oauth/access_token',
    describeRoute({
      description: 'Returns an access token',
      operationId: 'getAccessToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
      },
      tags: ['Public'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.String,
          oauth_nonce: Schema.String,
          oauth_timestamp: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          oauth_signature_method: Schema.String,
          oauth_version: Schema.String,
          oauth_signature: Schema.String,
          oauth_verifier: Schema.String,
          oauth_token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/request_token',
    describeRoute({
      description: 'Returns an oauth token and oauth token secret',
      operationId: 'getRequestToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
      },
      tags: ['Public'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.String,
          oauth_nonce: Schema.String,
          oauth_timestamp: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          oauth_signature_method: Schema.String,
          oauth_version: Schema.String,
          oauth_signature: Schema.String,
          oauth_callback: Schema.String.check(Schema.isPattern(/^http.*$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
