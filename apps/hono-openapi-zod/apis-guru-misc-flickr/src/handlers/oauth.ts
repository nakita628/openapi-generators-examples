import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const oauthHandler = new Hono()
  .get(
    '/oauth/access_token',
    describeRoute({
      description: 'Returns an access token',
      operationId: 'getAccessToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: 'OK',
        },
      },
      tags: ['Public'],
    }),
    validator(
      'query',
      z.object({
        oauth_consumer_key: z.string(),
        oauth_nonce: z.string(),
        oauth_timestamp: z.string().regex(/^[0-9]+$/),
        oauth_signature_method: z.string(),
        oauth_version: z.string(),
        oauth_signature: z.string(),
        oauth_verifier: z.string(),
        oauth_token: z.string(),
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
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: 'OK',
        },
      },
      tags: ['Public'],
    }),
    validator(
      'query',
      z.object({
        oauth_consumer_key: z.string(),
        oauth_nonce: z.string(),
        oauth_timestamp: z.string().regex(/^[0-9]+$/),
        oauth_signature_method: z.string(),
        oauth_version: z.string(),
        oauth_signature: z.string(),
        oauth_callback: z.string().regex(/^http.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
