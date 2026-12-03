import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    sValidator(
      'query',
      v.partial(
        v.object({
          oauth_consumer_key: v.string(),
          oauth_token: v.string(),
          oauth_signature_method: v.string(),
          oauth_signature: v.string(),
          oauth_timestamp: v.string(),
          oauth_nonce: v.string(),
          oauth_version: v.string(),
          oauth_verifier: v.string(),
          oauth_callback: v.string(),
          oauth_token_secret: v.string(),
          oauth_callback_confirmed: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/access_token_query',
    sValidator(
      'query',
      v.partial(
        v.object({
          oauth_consumer_key: v.string(),
          oauth_token: v.string(),
          oauth_signature_method: v.string(),
          oauth_signature: v.string(),
          oauth_timestamp: v.string(),
          oauth_nonce: v.string(),
          oauth_version: v.string(),
          oauth_verifier: v.string(),
          oauth_callback: v.string(),
          oauth_token_secret: v.string(),
          oauth_callback_confirmed: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorize',
    sValidator('query', v.partial(v.object({ oauth_token: v.string() }))),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize',
    sValidator(
      'query',
      v.partial(
        v.object({
          almighty: v.string(),
          access_organisations: v.string(),
          manage_organisations: v.string(),
          manage_organisations_services: v.string(),
          manage_organisations_applications: v.string(),
          manage_organisations_members: v.string(),
          access_organisations_bills: v.string(),
          access_organisations_credit_count: v.string(),
          access_organisations_consumption_statistics: v.string(),
          access_personal_information: v.string(),
          manage_personal_information: v.string(),
          manage_ssh_keys: v.string(),
          manage_services: v.string(),
          manage_applications: v.string(),
          access_bills: v.string(),
          access_credit_count: v.string(),
          access_consumption_statistics: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token',
    sValidator(
      'query',
      v.partial(
        v.object({
          oauth_consumer_key: v.string(),
          oauth_token: v.string(),
          oauth_signature_method: v.string(),
          oauth_signature: v.string(),
          oauth_timestamp: v.string(),
          oauth_nonce: v.string(),
          oauth_version: v.string(),
          oauth_verifier: v.string(),
          oauth_callback: v.string(),
          oauth_token_secret: v.string(),
          oauth_callback_confirmed: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token_query',
    sValidator(
      'query',
      v.partial(
        v.object({
          oauth_consumer_key: v.string(),
          oauth_token: v.string(),
          oauth_signature_method: v.string(),
          oauth_signature: v.string(),
          oauth_timestamp: v.string(),
          oauth_nonce: v.string(),
          oauth_version: v.string(),
          oauth_verifier: v.string(),
          oauth_callback: v.string(),
          oauth_token_secret: v.string(),
          oauth_callback_confirmed: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/rights', (c) => { throw new Error('Not implemented') })
