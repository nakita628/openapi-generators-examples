import { t, type UnwrapSchema } from 'elysia'

export const DomainsModel = {
  replaceDomainsByDomainRecordsParams: t.Object({
    domain: t.String({ example: 'example.com', description: 'The domain name' }),
  }),
  replaceDomainsByDomainRecordsQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  replaceDomainsByDomainRecordsResponse200: t.Object({ recordIds: t.Array(t.String()) }),
  getDomainsRecordsByRecordIdParams: t.Object({
    recordId: t.String({ description: 'The unique ID of the DNS record' }),
  }),
  getDomainsRecordsByRecordIdQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getDomainsRecordsByRecordIdResponse200: t.Object({
    comment: t.Optional(t.String()),
    createdAt: t.Optional(t.Union([t.Number(), t.Null()])),
    creator: t.String(),
    domain: t.String(),
    id: t.String(),
    name: t.String(),
    recordType: t.UnionEnum(
      ['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'HTTPS', 'MX', 'NS', 'SRV', 'TXT'],
      { default: undefined },
    ),
    ttl: t.Optional(t.Number()),
    type: t.UnionEnum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'HTTPS', 'MX', 'NS', 'SRV', 'TXT'], {
      default: undefined,
    }),
    value: t.String(),
  }),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}
