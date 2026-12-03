import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    sValidator(
      'query',
      type({
        'oauth_consumer_key?': 'string',
        'oauth_token?': 'string',
        'oauth_signature_method?': 'string',
        'oauth_signature?': 'string',
        'oauth_timestamp?': 'string',
        'oauth_nonce?': 'string',
        'oauth_version?': 'string',
        'oauth_verifier?': 'string',
        'oauth_callback?': 'string',
        'oauth_token_secret?': 'string',
        'oauth_callback_confirmed?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/access_token_query',
    sValidator(
      'query',
      type({
        'oauth_consumer_key?': 'string',
        'oauth_token?': 'string',
        'oauth_signature_method?': 'string',
        'oauth_signature?': 'string',
        'oauth_timestamp?': 'string',
        'oauth_nonce?': 'string',
        'oauth_version?': 'string',
        'oauth_verifier?': 'string',
        'oauth_callback?': 'string',
        'oauth_token_secret?': 'string',
        'oauth_callback_confirmed?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorize',
    sValidator('query', type({ 'oauth_token?': 'string' })),
    sValidator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize',
    sValidator(
      'query',
      type({
        'almighty?': 'string',
        'access_organisations?': 'string',
        'manage_organisations?': 'string',
        'manage_organisations_services?': 'string',
        'manage_organisations_applications?': 'string',
        'manage_organisations_members?': 'string',
        'access_organisations_bills?': 'string',
        'access_organisations_credit_count?': 'string',
        'access_organisations_consumption_statistics?': 'string',
        'access_personal_information?': 'string',
        'manage_personal_information?': 'string',
        'manage_ssh_keys?': 'string',
        'manage_services?': 'string',
        'manage_applications?': 'string',
        'access_bills?': 'string',
        'access_credit_count?': 'string',
        'access_consumption_statistics?': 'string',
      }),
    ),
    sValidator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token',
    sValidator(
      'query',
      type({
        'oauth_consumer_key?': 'string',
        'oauth_token?': 'string',
        'oauth_signature_method?': 'string',
        'oauth_signature?': 'string',
        'oauth_timestamp?': 'string',
        'oauth_nonce?': 'string',
        'oauth_version?': 'string',
        'oauth_verifier?': 'string',
        'oauth_callback?': 'string',
        'oauth_token_secret?': 'string',
        'oauth_callback_confirmed?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token_query',
    sValidator(
      'query',
      type({
        'oauth_consumer_key?': 'string',
        'oauth_token?': 'string',
        'oauth_signature_method?': 'string',
        'oauth_signature?': 'string',
        'oauth_timestamp?': 'string',
        'oauth_nonce?': 'string',
        'oauth_version?': 'string',
        'oauth_verifier?': 'string',
        'oauth_callback?': 'string',
        'oauth_token_secret?': 'string',
        'oauth_callback_confirmed?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/rights', (c) => { throw new Error('Not implemented') })
