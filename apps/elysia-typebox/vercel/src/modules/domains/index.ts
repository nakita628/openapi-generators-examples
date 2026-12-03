import { Elysia, t } from 'elysia'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .put('/domains/:domain/records', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.replaceDomainsByDomainRecordsParams,
    query: DomainsModel.replaceDomainsByDomainRecordsQuery,
    response: {
      200: DomainsModel.replaceDomainsByDomainRecordsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      415: t.Void(),
    },
    detail: { tags: [], operationId: 'replaceDomainsByDomainRecords' },
  })
  .get('/domains/records/:recordId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.getDomainsRecordsByRecordIdParams,
    query: DomainsModel.getDomainsRecordsByRecordIdQuery,
    response: {
      200: DomainsModel.getDomainsRecordsByRecordIdResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: { tags: [], operationId: 'getDomainsRecordsByRecordId' },
  })
