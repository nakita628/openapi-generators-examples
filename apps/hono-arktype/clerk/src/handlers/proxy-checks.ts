import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const proxyChecksHandler = new Hono().post(
  '/proxy_checks',
  sValidator(
    'json',
    type({
      'domain_id?': type('string').describe('The ID of the domain that will be updated.'),
      'proxy_url?': type('string').describe(
        'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
