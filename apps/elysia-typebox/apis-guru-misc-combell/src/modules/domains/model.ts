import { t, type UnwrapSchema } from 'elysia'
import { DomainSchema } from '../../components/schemas'

export const DomainsModel = {
  GetDomainsQuery: t.Object({
    skip: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items to skip in the resultset.',
      }),
    ),
    take: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      }),
    ),
  }),
  GetDomainsResponse200: t.Array(DomainSchema),
  GetDomainParams: t.Object({ domainName: t.String() }),
  GetDomainQuery: t.Object({ domain_name: t.String({ description: 'The domain name' }) }),
  EditNameServersParams: t.Object({ domainName: t.String() }),
  EditNameServersQuery: t.Object({ domain_name: t.String({ description: 'The domain name' }) }),
  ConfigureDomainParams: t.Object({ domainName: t.String() }),
  ConfigureDomainQuery: t.Object({ domain_name: t.String({ description: 'The domain name' }) }),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}
