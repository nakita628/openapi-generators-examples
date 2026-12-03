import { Elysia } from 'elysia'
import { DnsDomainSchema, DnsDomainRecordSchema, OperationSchema } from '../../components/schemas'
import { DnsDomainModel } from './model'

export const dnsDomain = new Elysia()
  .model({
    DnsDomain: DnsDomainSchema,
    DnsDomainRecord: DnsDomainRecordSchema,
    Operation: OperationSchema,
  })
  .get('/dns-domain/:domain-id/record', ({ params }) => { throw new Error('Not implemented') }, {
    params: DnsDomainModel.listDnsDomainRecordsParams,
    response: { 200: DnsDomainModel.listDnsDomainRecordsResponse200 },
    detail: {
      tags: ['record'],
      summary: 'List DNS domain records',
      operationId: 'list-dns-domain-records',
    },
  })
  .post('/dns-domain/:domain-id/record', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DnsDomainModel.createDnsDomainRecordParams,
    body: DnsDomainModel.createDnsDomainRecordBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['record'],
      summary: 'Create DNS domain record',
      operationId: 'create-dns-domain-record',
    },
  })
  .get('/dns-domain', () => { throw new Error('Not implemented') }, {
    response: { 200: DnsDomainModel.listDnsDomainsResponse200 },
    detail: { tags: ['domain'], summary: 'List DNS domains', operationId: 'list-dns-domains' },
  })
  .post('/dns-domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: DnsDomainModel.createDnsDomainBody,
    response: { 200: 'Operation' },
    detail: { tags: ['domain'], summary: 'Create DNS domain', operationId: 'create-dns-domain' },
  })
  .get('/dns-domain/:domain-id/record/:record-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DnsDomainModel.getDnsDomainRecordParams,
    response: { 200: 'DnsDomainRecord' },
    detail: {
      tags: ['record'],
      summary: 'Retrieve DNS domain record details',
      operationId: 'get-dns-domain-record',
    },
  })
  .put('/dns-domain/:domain-id/record/:record-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DnsDomainModel.updateDnsDomainRecordParams,
    body: DnsDomainModel.updateDnsDomainRecordBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['record'],
      summary: 'Update DNS domain record',
      operationId: 'update-dns-domain-record',
    },
  })
  .delete('/dns-domain/:domain-id/record/:record-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DnsDomainModel.deleteDnsDomainRecordParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['record'],
      summary: 'Delete DNS domain record',
      operationId: 'delete-dns-domain-record',
    },
  })
  .get('/dns-domain/:id/zone', ({ params }) => { throw new Error('Not implemented') }, {
    params: DnsDomainModel.getDnsDomainZoneFileParams,
    response: { 200: DnsDomainModel.getDnsDomainZoneFileResponse200 },
    detail: {
      tags: ['domain'],
      summary: 'Retrieve DNS domain zone file',
      operationId: 'get-dns-domain-zone-file',
    },
  })
  .get('/dns-domain/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DnsDomainModel.getDnsDomainParams,
    response: { 200: 'DnsDomain' },
    detail: {
      tags: ['domain'],
      summary: 'Retrieve DNS domain details',
      operationId: 'get-dns-domain',
    },
  })
  .delete('/dns-domain/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DnsDomainModel.deleteDnsDomainParams,
    response: { 200: 'Operation' },
    detail: { tags: ['domain'], summary: 'Delete DNS Domain', operationId: 'delete-dns-domain' },
  })
