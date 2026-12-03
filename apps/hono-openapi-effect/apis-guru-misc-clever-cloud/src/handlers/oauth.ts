import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          oauth_signature_method: Schema.optionalKey(Schema.String),
          oauth_signature: Schema.optionalKey(Schema.String),
          oauth_timestamp: Schema.optionalKey(Schema.String),
          oauth_nonce: Schema.optionalKey(Schema.String),
          oauth_version: Schema.optionalKey(Schema.String),
          oauth_verifier: Schema.optionalKey(Schema.String),
          oauth_callback: Schema.optionalKey(Schema.String),
          oauth_token_secret: Schema.optionalKey(Schema.String),
          oauth_callback_confirmed: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          oauth_signature_method: Schema.optionalKey(Schema.String),
          oauth_signature: Schema.optionalKey(Schema.String),
          oauth_timestamp: Schema.optionalKey(Schema.String),
          oauth_nonce: Schema.optionalKey(Schema.String),
          oauth_version: Schema.optionalKey(Schema.String),
          oauth_verifier: Schema.optionalKey(Schema.String),
          oauth_callback: Schema.optionalKey(Schema.String),
          oauth_token_secret: Schema.optionalKey(Schema.String),
          oauth_callback_confirmed: Schema.optionalKey(Schema.String),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ oauth_token: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          almighty: Schema.optionalKey(Schema.String),
          access_organisations: Schema.optionalKey(Schema.String),
          manage_organisations: Schema.optionalKey(Schema.String),
          manage_organisations_services: Schema.optionalKey(Schema.String),
          manage_organisations_applications: Schema.optionalKey(Schema.String),
          manage_organisations_members: Schema.optionalKey(Schema.String),
          access_organisations_bills: Schema.optionalKey(Schema.String),
          access_organisations_credit_count: Schema.optionalKey(Schema.String),
          access_organisations_consumption_statistics: Schema.optionalKey(Schema.String),
          access_personal_information: Schema.optionalKey(Schema.String),
          manage_personal_information: Schema.optionalKey(Schema.String),
          manage_ssh_keys: Schema.optionalKey(Schema.String),
          manage_services: Schema.optionalKey(Schema.String),
          manage_applications: Schema.optionalKey(Schema.String),
          access_bills: Schema.optionalKey(Schema.String),
          access_credit_count: Schema.optionalKey(Schema.String),
          access_consumption_statistics: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          oauth_signature_method: Schema.optionalKey(Schema.String),
          oauth_signature: Schema.optionalKey(Schema.String),
          oauth_timestamp: Schema.optionalKey(Schema.String),
          oauth_nonce: Schema.optionalKey(Schema.String),
          oauth_version: Schema.optionalKey(Schema.String),
          oauth_verifier: Schema.optionalKey(Schema.String),
          oauth_callback: Schema.optionalKey(Schema.String),
          oauth_token_secret: Schema.optionalKey(Schema.String),
          oauth_callback_confirmed: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          oauth_signature_method: Schema.optionalKey(Schema.String),
          oauth_signature: Schema.optionalKey(Schema.String),
          oauth_timestamp: Schema.optionalKey(Schema.String),
          oauth_nonce: Schema.optionalKey(Schema.String),
          oauth_version: Schema.optionalKey(Schema.String),
          oauth_verifier: Schema.optionalKey(Schema.String),
          oauth_callback: Schema.optionalKey(Schema.String),
          oauth_token_secret: Schema.optionalKey(Schema.String),
          oauth_callback_confirmed: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RightsSchema)) },
          },
          description: 'getAvailableRights',
        },
      },
      tags: ['all', 'oauth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
