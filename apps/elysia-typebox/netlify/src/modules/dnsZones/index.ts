import { Elysia, t } from 'elysia'
import {
  DnsRecordSchema,
  DnsRecordCreateSchema,
  DnsRecordsSchema,
  DnsZoneSchema,
  DnsZoneSetupSchema,
  DnsZonesSchema,
  ErrorSchema,
} from '../../components/schemas'
import { DnsZonesModel } from './model'

export const dnsZones = new Elysia()
  .model({
    DnsRecord: DnsRecordSchema,
    DnsRecordCreate: DnsRecordCreateSchema,
    DnsRecords: DnsRecordsSchema,
    DnsZone: DnsZoneSchema,
    DnsZoneSetup: DnsZoneSetupSchema,
    DnsZones: DnsZonesSchema,
    Error: ErrorSchema,
  })
  .get('/dns_zones', ({ query }) => { throw new Error('Not implemented') }, {
    query: DnsZonesModel.getDnsZonesQuery,
    response: { 200: 'DnsZones', default: 'Error' },
    detail: {
      tags: ['dnsZone'],
      summary: 'List DNS zones',
      description:
        'Returns the DNS zones for the team given by `account_slug`, or all DNS zones the current user can access.',
      operationId: 'getDnsZones',
    },
  })
  .post('/dns_zones', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DnsZoneSetup',
    response: { 201: 'DnsZone', default: 'Error' },
    detail: { tags: ['dnsZone'], summary: 'Create a DNS zone', operationId: 'createDnsZone' },
  })
  .get('/dns_zones/:zone_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DnsZonesModel.getDnsZoneParams,
    response: { 200: 'DnsZone', default: 'Error' },
    detail: { tags: ['dnsZone'], summary: 'Get a DNS zone', operationId: 'getDnsZone' },
  })
  .delete('/dns_zones/:zone_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DnsZonesModel.deleteDnsZoneParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: { tags: ['dnsZone'], summary: 'Delete a DNS zone', operationId: 'deleteDnsZone' },
  })
  .put('/dns_zones/:zone_id/transfer', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DnsZonesModel.transferDnsZoneParams,
    query: DnsZonesModel.transferDnsZoneQuery,
    response: { 200: 'DnsZone', default: 'Error' },
    detail: {
      tags: ['dnsZone'],
      summary: 'Transfer a DNS zone to another team',
      operationId: 'transferDnsZone',
    },
  })
  .get('/dns_zones/:zone_id/dns_records', ({ params }) => { throw new Error('Not implemented') }, {
    params: DnsZonesModel.getDnsRecordsParams,
    response: { 200: 'DnsRecords', default: 'Error' },
    detail: {
      tags: ['dnsZone'],
      summary: "List a DNS zone's records",
      operationId: 'getDnsRecords',
    },
  })
  .post('/dns_zones/:zone_id/dns_records', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DnsZonesModel.createDnsRecordParams,
    body: 'DnsRecordCreate',
    response: { 201: 'DnsRecord', default: 'Error' },
    detail: { tags: ['dnsZone'], summary: 'Create a DNS record', operationId: 'createDnsRecord' },
  })
  .get('/dns_zones/:zone_id/dns_records/:dns_record_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DnsZonesModel.getIndividualDnsRecordParams,
    response: { 200: 'DnsRecord', default: 'Error' },
    detail: {
      tags: ['dnsZone'],
      summary: 'Get a DNS record',
      operationId: 'getIndividualDnsRecord',
    },
  })
  .delete('/dns_zones/:zone_id/dns_records/:dns_record_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DnsZonesModel.deleteDnsRecordParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: { tags: ['dnsZone'], summary: 'Delete a DNS record', operationId: 'deleteDnsRecord' },
  })
