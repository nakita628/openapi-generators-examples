import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DomainDetailSchema,
  DomainSchema,
  RegisterDomainSchema,
  TransferDomainSchema,
} from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure
    .input(
      type({
        'skip?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of items to skip in the resultset.',
        ),
        'take?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      }),
    )
    .output(type(DomainSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsRegistrations: t.procedure.input(RegisterDomainSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDomainsTransfers: t.procedure.input(TransferDomainSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDomainsDomainName: t.procedure
    .input(type({ domain_name: type('string').describe('The domain name'), domainName: 'string' }))
    .output(DomainDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameNameservers: t.procedure
    .input(
      type({
        domain_name: type('string').describe('The domain name'),
        domainName: 'string',
        'name_servers?': type('string[]').describe('List of name servers.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameRenew: t.procedure
    .input(
      type({
        domain_name: type('string').describe('The domain name'),
        domainName: 'string',
        'will_renew?': type('boolean').describe('Indication of renewal.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
