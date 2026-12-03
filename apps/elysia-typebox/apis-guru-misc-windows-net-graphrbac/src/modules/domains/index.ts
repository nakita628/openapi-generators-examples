import { Elysia } from 'elysia'
import { DomainSchema, DomainListResultSchema } from '../../components/schemas'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .model({ Domain: DomainSchema, DomainListResult: DomainListResultSchema })
  .get('/:tenantID/domains', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.Domains_ListParams,
    query: DomainsModel.Domains_ListQuery,
    response: { 200: 'DomainListResult' },
    detail: {
      tags: ['Domain'],
      description: 'Gets a list of domains for the current tenant.',
      operationId: 'Domains_List',
    },
  })
  .get('/:tenantID/domains/:domainName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.Domains_GetParams,
    query: DomainsModel.Domains_GetQuery,
    response: { 200: 'Domain' },
    detail: {
      tags: ['Domain'],
      description: 'Gets a specific domain in the current tenant.',
      operationId: 'Domains_Get',
    },
  })
