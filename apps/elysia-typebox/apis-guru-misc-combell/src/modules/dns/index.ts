import { Elysia, t } from 'elysia'
import { DnsRecordSchema } from '../../components/schemas'
import { DnsModel } from './model'

export const dns = new Elysia()
  .model({ DnsRecord: DnsRecordSchema })
  .get('/dns/:domainName/records', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DnsModel.getDnsByDomainNameRecordsParams,
    query: DnsModel.getDnsByDomainNameRecordsQuery,
    response: { 200: DnsModel.getDnsByDomainNameRecordsResponse200 },
    detail: {
      tags: ['DNS records'],
      summary: 'Get records',
      operationId: 'getDnsByDomainNameRecords',
    },
  })
  .post('/dns/:domainName/records', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DnsModel.postDnsByDomainNameRecordsParams,
    query: DnsModel.postDnsByDomainNameRecordsQuery,
    body: 'DnsRecord',
    response: { 201: t.Void() },
    detail: {
      tags: ['DNS records'],
      summary: 'Create a record',
      operationId: 'postDnsByDomainNameRecords',
    },
  })
  .get('/dns/:domainName/records/:recordId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DnsModel.getDnsByDomainNameRecordsByRecordIdParams,
    query: DnsModel.getDnsByDomainNameRecordsByRecordIdQuery,
    response: { 200: 'DnsRecord' },
    detail: {
      tags: ['DNS records'],
      summary: 'Get specific record',
      operationId: 'getDnsByDomainNameRecordsByRecordId',
    },
  })
  .put('/dns/:domainName/records/:recordId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DnsModel.putDnsByDomainNameRecordsByRecordIdParams,
    query: DnsModel.putDnsByDomainNameRecordsByRecordIdQuery,
    body: 'DnsRecord',
    response: { 200: t.Void() },
    detail: {
      tags: ['DNS records'],
      summary: 'Edit a record',
      operationId: 'putDnsByDomainNameRecordsByRecordId',
    },
  })
  .delete('/dns/:domainName/records/:recordId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DnsModel.deleteDnsByDomainNameRecordsByRecordIdParams,
    query: DnsModel.deleteDnsByDomainNameRecordsByRecordIdQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['DNS records'],
      summary: 'Delete a record',
      operationId: 'deleteDnsByDomainNameRecordsByRecordId',
    },
  })
