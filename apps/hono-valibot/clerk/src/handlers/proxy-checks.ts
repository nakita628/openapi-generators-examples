import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const proxyChecksHandler = new Hono().post(
  '/proxy_checks',
  sValidator(
    'json',
    v.partial(
      v.object({
        domain_id: v.pipe(v.string(), v.description('The ID of the domain that will be updated.')),
        proxy_url: v.pipe(
          v.string(),
          v.description(
            'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
