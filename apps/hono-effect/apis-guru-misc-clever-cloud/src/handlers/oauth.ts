import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ oauth_token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize',
    sValidator(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token',
    sValidator(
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
    sValidator(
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
  .get('/oauth/rights', (c) => { throw new Error('Not implemented') })
