import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono()
  .get(
    '/oauth/access_token',
    sValidator(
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
    sValidator(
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
