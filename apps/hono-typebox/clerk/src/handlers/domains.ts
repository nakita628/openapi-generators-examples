import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const domainsHandler = new Hono()
  .get('/domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/domains',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'The new domain name. Can contain the port for development instances.',
        }),
        is_satellite: Type.Boolean({
          description:
            'Marks the new domain as satellite. Set to `false` only when migrating a production instance from an active provider domain to a custom domain.',
        }),
        proxy_url: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. Applicable only to production instances.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:domain_id',
    tbValidator('param', Type.Object({ domain_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/domains/:domain_id',
    tbValidator('param', Type.Object({ domain_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The new domain name. For development instances, can contain the port,\ni.e `myhostname:3000`. For production instances, must be a valid FQDN,\ni.e `mysite.com`. Cannot contain protocol scheme.',
              }),
              Type.Null(),
            ]),
          ),
          proxy_url: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The full URL of the proxy that will forward requests to Clerk's Frontend API.\nCan only be updated for production instances.",
              }),
              Type.Null(),
            ]),
          ),
          is_secondary: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
