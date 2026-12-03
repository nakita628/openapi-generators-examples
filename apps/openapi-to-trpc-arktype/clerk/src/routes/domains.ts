import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletedObjectSchema, DomainSchema, DomainsSchema } from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure.output(DomainsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDomains: t.procedure
    .input(
      type({
        name: type('string').describe(
          'The new domain name. Can contain the port for development instances.',
        ),
        is_satellite: type('boolean').describe(
          'Marks the new domain as satellite. Set to `false` only when migrating a production instance from an active provider domain to a custom domain.',
        ),
        'proxy_url?': type('string | null').describe(
          'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. Applicable only to production instances.',
        ),
      }),
    )
    .output(DomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainId: t.procedure
    .input(type({ domain_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainId: t.procedure
    .input(
      type({
        domain_id: 'string',
        'name?': type('string | null').describe(
          'The new domain name. For development instances, can contain the port,\ni.e `myhostname:3000`. For production instances, must be a valid FQDN,\ni.e `mysite.com`. Cannot contain protocol scheme.',
        ),
        'proxy_url?': type('string | null').describe(
          "The full URL of the proxy that will forward requests to Clerk's Frontend API.\nCan only be updated for production instances.",
        ),
        'is_secondary?': type('boolean | null').describe(
          'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
        ),
      }),
    )
    .output(DomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
