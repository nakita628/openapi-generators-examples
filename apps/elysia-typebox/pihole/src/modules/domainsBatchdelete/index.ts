import { Elysia, t } from 'elysia'
import { DomainsBatchdeleteModel } from './model'

export const domainsBatchdelete = new Elysia().post('/domains:batchDelete', ({ body }) => { throw new Error('Not implemented') }, {
  body: DomainsBatchdeleteModel.batchDelete_domainsBody,
  response: {
    204: t.Void(),
    400: DomainsBatchdeleteModel.batchDelete_domainsResponse400,
    401: DomainsBatchdeleteModel.batchDelete_domainsResponse401,
    404: DomainsBatchdeleteModel.batchDelete_domainsResponse404,
  },
  detail: {
    tags: ['Domain management'],
    summary: 'Delete multiple domains',
    description: '*Note:* There will be no content on success.\n',
    operationId: 'batchDelete_domains',
  },
})
