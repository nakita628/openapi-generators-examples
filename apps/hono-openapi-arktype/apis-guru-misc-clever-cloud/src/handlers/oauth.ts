import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { RightsSchema } from '../components'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    describeRoute({
      operationId: 'postOauthAccessToken',
      responses: { '200': { description: 'postAccessTokenRequest' } },
      tags: ['all', 'oauth'],
    }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'oauth'] }),
    validator(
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
    describeRoute({
      operationId: 'getOauthAuthorize',
      responses: { '200': { description: 'authorizeForm' } },
      tags: ['all', 'oauth'],
    }),
    validator('query', type({ 'oauth_token?': 'string' })),
    validator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize',
    describeRoute({
      operationId: 'postOauthAuthorize',
      responses: { '200': { description: 'authorizeToken' } },
      tags: ['all', 'oauth'],
    }),
    validator(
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
    validator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token',
    describeRoute({
      operationId: 'postOauthRequestToken',
      responses: { '200': { description: 'postReqTokenRequest' } },
      tags: ['all', 'oauth'],
    }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'oauth'] }),
    validator(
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
    '/oauth/rights',
    describeRoute({
      operationId: 'getOauthRights',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RightsSchema) } },
          description: 'getAvailableRights',
        },
      },
      tags: ['all', 'oauth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
