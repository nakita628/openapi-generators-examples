import { t, type UnwrapSchema } from 'elysia'

export const DomainsModel = {
  AddDomainBody: t.Object({
    name: t.String({
      description: 'The new domain name. Can contain the port for development instances.',
    }),
    is_satellite: t.Boolean({
      description:
        'Marks the new domain as satellite. Set to `false` only when migrating a production instance from an active provider domain to a custom domain.',
    }),
    proxy_url: t.Optional(
      t.Union([
        t.String({
          description:
            'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. Applicable only to production instances.',
        }),
        t.Null(),
      ]),
    ),
  }),
  DeleteDomainParams: t.Object({ domain_id: t.String() }),
  UpdateDomainParams: t.Object({ domain_id: t.String() }),
  UpdateDomainBody: t.Object(
    {
      name: t.Optional(
        t.Union([
          t.String({
            description:
              'The new domain name. For development instances, can contain the port,\ni.e `myhostname:3000`. For production instances, must be a valid FQDN,\ni.e `mysite.com`. Cannot contain protocol scheme.',
          }),
          t.Null(),
        ]),
      ),
      proxy_url: t.Optional(
        t.Union([
          t.String({
            description:
              "The full URL of the proxy that will forward requests to Clerk's Frontend API.\nCan only be updated for production instances.",
          }),
          t.Null(),
        ]),
      ),
      is_secondary: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}
