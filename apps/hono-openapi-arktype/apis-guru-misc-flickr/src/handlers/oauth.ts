import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const oauthHandler = new Hono()
  .get(
    '/oauth/access_token',
    describeRoute({
      description: 'Returns an access token',
      operationId: 'getAccessToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'OK',
        },
      },
      tags: ['Public'],
    }),
    validator(
      'query',
      type({
        oauth_consumer_key: 'string',
        oauth_nonce: 'string',
        oauth_timestamp: type('string').and(/^[0-9]+$/),
        oauth_signature_method: 'string',
        oauth_version: 'string',
        oauth_signature: 'string',
        oauth_verifier: 'string',
        oauth_token: 'string',
      }),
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
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'OK',
        },
      },
      tags: ['Public'],
    }),
    validator(
      'query',
      type({
        oauth_consumer_key: 'string',
        oauth_nonce: 'string',
        oauth_timestamp: type('string').and(/^[0-9]+$/),
        oauth_signature_method: 'string',
        oauth_version: 'string',
        oauth_signature: 'string',
        oauth_callback: type('string').and(/^http.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
