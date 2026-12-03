import { t, type UnwrapSchema } from 'elysia'
import { DnsRecordSchema } from '../../components/schemas'

export const DnsModel = {
  getDnsByDomainNameRecordsParams: t.Object({ domainName: t.String() }),
  getDnsByDomainNameRecordsQuery: t.Object({
    domain_name: t.String({ description: 'The domain name.' }),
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
    type: t.Optional(
      t.Union([
        t.String({
          description:
            'Filters records matching the type. Most other filters only apply when this filter is specified.',
        }),
        t.Null(),
      ]),
    ),
    record_name: t.Optional(
      t.Union([
        t.String({
          description:
            'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
        }),
        t.Null(),
      ]),
    ),
    service: t.Optional(
      t.Union([
        t.String({
          description:
            'Filters records for the service. This filter only applies to lookups of SRV records.',
        }),
        t.Null(),
      ]),
    ),
  }),
  getDnsByDomainNameRecordsResponse200: t.Array(DnsRecordSchema),
  postDnsByDomainNameRecordsParams: t.Object({ domainName: t.String() }),
  postDnsByDomainNameRecordsQuery: t.Object({
    domain_name: t.String({ description: 'The domain name.' }),
  }),
  getDnsByDomainNameRecordsByRecordIdParams: t.Object({
    domainName: t.String(),
    recordId: t.String(),
  }),
  getDnsByDomainNameRecordsByRecordIdQuery: t.Object({
    domain_name: t.String({ description: 'The domain name.' }),
    record_id: t.String({ description: 'The id of the record.' }),
  }),
  putDnsByDomainNameRecordsByRecordIdParams: t.Object({
    domainName: t.String(),
    recordId: t.String(),
  }),
  putDnsByDomainNameRecordsByRecordIdQuery: t.Object({
    domain_name: t.String({ description: 'The domain name.' }),
    record_id: t.String({ description: 'The id of the record.' }),
  }),
  deleteDnsByDomainNameRecordsByRecordIdParams: t.Object({
    domainName: t.String(),
    recordId: t.String(),
  }),
  deleteDnsByDomainNameRecordsByRecordIdQuery: t.Object({
    domain_name: t.String({ description: 'The domain name.' }),
    record_id: t.String({ description: 'The id of the record.' }),
  }),
} as const

export type DnsModel = { [k in keyof typeof DnsModel]: UnwrapSchema<(typeof DnsModel)[k]> }
