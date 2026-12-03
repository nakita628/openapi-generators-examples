import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    sValidator(
      'query',
      z.object({
        oauth_consumer_key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        oauth_signature_method: z.string().exactOptional(),
        oauth_signature: z.string().exactOptional(),
        oauth_timestamp: z.string().exactOptional(),
        oauth_nonce: z.string().exactOptional(),
        oauth_version: z.string().exactOptional(),
        oauth_verifier: z.string().exactOptional(),
        oauth_callback: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
        oauth_callback_confirmed: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/access_token_query',
    sValidator(
      'query',
      z.object({
        oauth_consumer_key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        oauth_signature_method: z.string().exactOptional(),
        oauth_signature: z.string().exactOptional(),
        oauth_timestamp: z.string().exactOptional(),
        oauth_nonce: z.string().exactOptional(),
        oauth_version: z.string().exactOptional(),
        oauth_verifier: z.string().exactOptional(),
        oauth_callback: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
        oauth_callback_confirmed: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorize',
    sValidator('query', z.object({ oauth_token: z.string().exactOptional() })),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize',
    sValidator(
      'query',
      z.object({
        almighty: z.string().exactOptional(),
        access_organisations: z.string().exactOptional(),
        manage_organisations: z.string().exactOptional(),
        manage_organisations_services: z.string().exactOptional(),
        manage_organisations_applications: z.string().exactOptional(),
        manage_organisations_members: z.string().exactOptional(),
        access_organisations_bills: z.string().exactOptional(),
        access_organisations_credit_count: z.string().exactOptional(),
        access_organisations_consumption_statistics: z.string().exactOptional(),
        access_personal_information: z.string().exactOptional(),
        manage_personal_information: z.string().exactOptional(),
        manage_ssh_keys: z.string().exactOptional(),
        manage_services: z.string().exactOptional(),
        manage_applications: z.string().exactOptional(),
        access_bills: z.string().exactOptional(),
        access_credit_count: z.string().exactOptional(),
        access_consumption_statistics: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token',
    sValidator(
      'query',
      z.object({
        oauth_consumer_key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        oauth_signature_method: z.string().exactOptional(),
        oauth_signature: z.string().exactOptional(),
        oauth_timestamp: z.string().exactOptional(),
        oauth_nonce: z.string().exactOptional(),
        oauth_version: z.string().exactOptional(),
        oauth_verifier: z.string().exactOptional(),
        oauth_callback: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
        oauth_callback_confirmed: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/request_token_query',
    sValidator(
      'query',
      z.object({
        oauth_consumer_key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        oauth_signature_method: z.string().exactOptional(),
        oauth_signature: z.string().exactOptional(),
        oauth_timestamp: z.string().exactOptional(),
        oauth_nonce: z.string().exactOptional(),
        oauth_version: z.string().exactOptional(),
        oauth_verifier: z.string().exactOptional(),
        oauth_callback: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
        oauth_callback_confirmed: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/rights', (c) => { throw new Error('Not implemented') })
