import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const domainsHandler = new Hono()
  .get('/domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/domains',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The new domain name. Can contain the port for development instances.'),
        ),
        is_satellite: v.pipe(
          v.boolean(),
          v.description(
            'Marks the new domain as satellite. Set to `false` only when migrating a production instance from an active provider domain to a custom domain.',
          ),
        ),
        proxy_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. Applicable only to production instances.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:domain_id',
    sValidator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/domains/:domain_id',
    sValidator('param', v.object({ domain_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          name: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The new domain name. For development instances, can contain the port,\ni.e `myhostname:3000`. For production instances, must be a valid FQDN,\ni.e `mysite.com`. Cannot contain protocol scheme.',
            ),
          ),
          proxy_url: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The full URL of the proxy that will forward requests to Clerk's Frontend API.\nCan only be updated for production instances.",
            ),
          ),
          is_secondary: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
