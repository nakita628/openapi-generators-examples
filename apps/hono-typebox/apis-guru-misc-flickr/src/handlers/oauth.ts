import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono()
  .get(
    '/oauth/access_token',
    tbValidator(
      'query',
      Type.Object({
        oauth_consumer_key: Type.String(),
        oauth_nonce: Type.String(),
        oauth_timestamp: Type.String({ pattern: '^[0-9]+$' }),
        oauth_signature_method: Type.String(),
        oauth_version: Type.String(),
        oauth_signature: Type.String(),
        oauth_verifier: Type.String(),
        oauth_token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/request_token',
    tbValidator(
      'query',
      Type.Object({
        oauth_consumer_key: Type.String(),
        oauth_nonce: Type.String(),
        oauth_timestamp: Type.String({ pattern: '^[0-9]+$' }),
        oauth_signature_method: Type.String(),
        oauth_version: Type.String(),
        oauth_signature: Type.String(),
        oauth_callback: Type.String({ pattern: '^http.*$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
