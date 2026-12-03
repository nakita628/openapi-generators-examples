import { Elysia } from 'elysia'
import { DomainNameSchema, OperationSchema, ReverseDnsRecordSchema } from '../../components/schemas'
import { ReverseDnsModel } from './model'

export const reverseDns = new Elysia()
  .model({
    DomainName: DomainNameSchema,
    Operation: OperationSchema,
    ReverseDnsRecord: ReverseDnsRecordSchema,
  })
  .get('/reverse-dns/elastic-ip/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReverseDnsModel.getReverseDnsElasticIpParams,
    response: { 200: 'ReverseDnsRecord' },
    detail: {
      tags: ['reverse-dns'],
      summary: 'Query the PTR DNS records for an elastic IP',
      operationId: 'get-reverse-dns-elastic-ip',
    },
  })
  .post('/reverse-dns/elastic-ip/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReverseDnsModel.updateReverseDnsElasticIpParams,
    body: ReverseDnsModel.updateReverseDnsElasticIpBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['reverse-dns'],
      summary: 'Update/Create the PTR DNS record for an elastic IP',
      operationId: 'update-reverse-dns-elastic-ip',
    },
  })
  .delete('/reverse-dns/elastic-ip/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReverseDnsModel.deleteReverseDnsElasticIpParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['reverse-dns'],
      summary: 'Delete the PTR DNS record for an elastic IP',
      operationId: 'delete-reverse-dns-elastic-ip',
    },
  })
  .get('/reverse-dns/instance/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReverseDnsModel.getReverseDnsInstanceParams,
    response: { 200: 'ReverseDnsRecord' },
    detail: {
      tags: ['reverse-dns'],
      summary: 'Query the PTR DNS records for an instance',
      operationId: 'get-reverse-dns-instance',
    },
  })
  .post('/reverse-dns/instance/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReverseDnsModel.updateReverseDnsInstanceParams,
    body: ReverseDnsModel.updateReverseDnsInstanceBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['reverse-dns'],
      summary: 'Update/Create the PTR DNS record for an instance',
      operationId: 'update-reverse-dns-instance',
    },
  })
  .delete('/reverse-dns/instance/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReverseDnsModel.deleteReverseDnsInstanceParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['reverse-dns'],
      summary: 'Delete the PTR DNS record for an instance',
      operationId: 'delete-reverse-dns-instance',
    },
  })
