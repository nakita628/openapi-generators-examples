import { Elysia, t } from 'elysia'
import { DnsRecordEntitySchema } from '../../components/schemas'
import { DnsRecordsModel } from './model'

export const dnsRecords = new Elysia()
  .model({ DnsRecordEntity: DnsRecordEntitySchema })
  .get('/dns_records', ({ query }) => { throw new Error('Not implemented') }, {
    query: DnsRecordsModel.GetDnsRecordsQuery,
    response: {
      200: DnsRecordsModel.GetDnsRecordsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['dns_records'],
      summary: 'Show site DNS configuration.',
      description: 'Show site DNS configuration.',
      operationId: 'GetDnsRecords',
    },
  })
