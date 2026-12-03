import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    tbValidator(
      'query',
      Type.Object({
        oauth_consumer_key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        oauth_signature_method: Type.Optional(Type.String()),
        oauth_signature: Type.Optional(Type.String()),
        oauth_timestamp: Type.Optional(Type.String()),
        oauth_nonce: Type.Optional(Type.String()),
        oauth_version: Type.Optional(Type.String()),
        oauth_verifier: Type.Optional(Type.String()),
        oauth_callback: Type.Optional(Type.String()),
        oauth_token_secret: Type.Optional(Type.String()),
        oauth_callback_confirmed: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/access_token_query',
    tbValidator(
      'query',
      Type.Object({
        oauth_consumer_key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        oauth_signature_method: Type.Optional(Type.String()),
        oauth_signature: Type.Optional(Type.String()),
        oauth_timestamp: Type.Optional(Type.String()),
        oauth_nonce: Type.Optional(Type.String()),
        oauth_version: Type.Optional(Type.String()),
        oauth_verifier: Type.Optional(Type.String()),
        oauth_callback: Type.Optional(Type.String()),
        oauth_token_secret: Type.Optional(Type.String()),
        oauth_callback_confirmed: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorize',
    tbValidator('query', Type.Object({ oauth_token: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize',
    tbValidator(
      'query',
      Type.Object({
        almighty: Type.Optional(Type.String()),
        access_organisations: Type.Optional(Type.String()),
        manage_organisations: Type.Optional(Type.String()),
        manage_organisations_services: Type.Optional(Type.String()),
        manage_organisations_applications: Type.Optional(Type.String()),
        manage_organisations_members: Type.Optional(Type.String()),
        access_organisations_bills: Type.Optional(Type.String()),
        access_organisations_credit_count: Type.Optional(Type.String()),
        access_organisations_consumption_statistics: Type.Optional(Type.String()),
        access_personal_information: Type.Optional(Type.String()),
        manage_personal_information: Type.Optional(Type.String()),
        manage_ssh_keys: Type.Optional(Type.String()),
        manage_services: Type.Optional(Type.String()),
        manage_applications: Type.Optional(Type.String()),
        access_bills: Type.Optional(Type.String()),
        access_credit_count: Type.Optional(Type.String()),
        access_consumption_statistics: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token',
    tbValidator(
      'query',
      Type.Object({
        oauth_consumer_key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        oauth_signature_method: Type.Optional(Type.String()),
        oauth_signature: Type.Optional(Type.String()),
        oauth_timestamp: Type.Optional(Type.String()),
        oauth_nonce: Type.Optional(Type.String()),
        oauth_version: Type.Optional(Type.String()),
        oauth_verifier: Type.Optional(Type.String()),
        oauth_callback: Type.Optional(Type.String()),
        oauth_token_secret: Type.Optional(Type.String()),
        oauth_callback_confirmed: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token_query',
    tbValidator(
      'query',
      Type.Object({
        oauth_consumer_key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        oauth_signature_method: Type.Optional(Type.String()),
        oauth_signature: Type.Optional(Type.String()),
        oauth_timestamp: Type.Optional(Type.String()),
        oauth_nonce: Type.Optional(Type.String()),
        oauth_version: Type.Optional(Type.String()),
        oauth_verifier: Type.Optional(Type.String()),
        oauth_callback: Type.Optional(Type.String()),
        oauth_token_secret: Type.Optional(Type.String()),
        oauth_callback_confirmed: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/rights', (c) => { throw new Error('Not implemented') })
