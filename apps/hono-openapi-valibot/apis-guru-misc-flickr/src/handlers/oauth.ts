import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const oauthHandler = new Hono()
  .get(
    '/oauth/access_token',
    describeRoute({
      description: 'Returns an access token',
      operationId: 'getAccessToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: 'OK',
        },
      },
      tags: ['Public'],
    }),
    validator(
      'query',
      v.object({
        oauth_consumer_key: v.string(),
        oauth_nonce: v.string(),
        oauth_timestamp: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        oauth_signature_method: v.string(),
        oauth_version: v.string(),
        oauth_signature: v.string(),
        oauth_verifier: v.string(),
        oauth_token: v.string(),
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
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: 'OK',
        },
      },
      tags: ['Public'],
    }),
    validator(
      'query',
      v.object({
        oauth_consumer_key: v.string(),
        oauth_nonce: v.string(),
        oauth_timestamp: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        oauth_signature_method: v.string(),
        oauth_version: v.string(),
        oauth_signature: v.string(),
        oauth_callback: v.pipe(v.string(), v.regex(/^http.*$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
