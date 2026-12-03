import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'oauth'] }),
    validator(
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
    describeRoute({
      operationId: 'getOauthAuthorize',
      responses: { '200': { description: 'authorizeForm' } },
      tags: ['all', 'oauth'],
    }),
    validator('query', v.partial(v.object({ oauth_token: v.string() }))),
    validator('header', v.partial(v.object({ cookie: v.string() }))),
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
    validator('header', v.partial(v.object({ cookie: v.string() }))),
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
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'oauth'] }),
    validator(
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
