import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono()
  .get(
    '/oauth/access_token',
    sValidator(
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
    sValidator(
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
