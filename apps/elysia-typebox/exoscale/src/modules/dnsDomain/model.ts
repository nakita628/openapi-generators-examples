import { t, type UnwrapSchema } from 'elysia'
import { DnsDomainSchema, DnsDomainRecordSchema } from '../../components/schemas'

export const DnsDomainModel = {
  listDnsDomainRecordsParams: t.Object({ 'domain-id': t.String({ format: 'uuid' }) }),
  listDnsDomainRecordsResponse200: t.Object({
    'dns-domain-records': t.Optional(t.Array(DnsDomainRecordSchema)),
  }),
  createDnsDomainRecordParams: t.Object({ 'domain-id': t.String({ format: 'uuid' }) }),
  createDnsDomainRecordBody: t.Object({
    name: t.String({ description: 'DNS domain record name' }),
    type: t.UnionEnum(
      [
        'NS',
        'CAA',
        'NAPTR',
        'POOL',
        'A',
        'HINFO',
        'CNAME',
        'SSHFP',
        'SRV',
        'AAAA',
        'MX',
        'TXT',
        'ALIAS',
        'URL',
      ],
      { description: 'DNS domain record type', default: undefined },
    ),
    content: t.String({ description: 'DNS domain record content' }),
    ttl: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'DNS domain record TTL',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'DNS domain record priority',
      }),
    ),
  }),
  listDnsDomainsResponse200: t.Object({ 'dns-domains': t.Optional(t.Array(DnsDomainSchema)) }),
  createDnsDomainBody: t.Object(
    { 'unicode-name': t.Optional(t.String({ description: 'Domain name' })) },
    { description: 'DNS Domain' },
  ),
  getDnsDomainRecordParams: t.Object({
    'domain-id': t.String({ format: 'uuid' }),
    'record-id': t.String({ format: 'uuid' }),
  }),
  updateDnsDomainRecordParams: t.Object({
    'domain-id': t.String({ format: 'uuid' }),
    'record-id': t.String({ format: 'uuid' }),
  }),
  updateDnsDomainRecordBody: t.Object({
    name: t.Optional(t.String({ description: 'DNS domain record name' })),
    content: t.Optional(t.String({ description: 'DNS domain record content' })),
    ttl: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'DNS domain record TTL',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'DNS domain record priority',
      }),
    ),
  }),
  deleteDnsDomainRecordParams: t.Object({
    'domain-id': t.String({ format: 'uuid' }),
    'record-id': t.String({ format: 'uuid' }),
  }),
  getDnsDomainZoneFileParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getDnsDomainZoneFileResponse200: t.Object({ 'zone-file': t.Optional(t.String()) }),
  getDnsDomainParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteDnsDomainParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type DnsDomainModel = {
  [k in keyof typeof DnsDomainModel]: UnwrapSchema<(typeof DnsDomainModel)[k]>
}
