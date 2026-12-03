import { Elysia, t } from 'elysia'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .get('/domains/:domain/check', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.checkDomainParams,
    response: { 200: DomainsModel.checkDomainResponse200 },
    detail: { tags: [], description: 'Check domain availability', operationId: 'checkDomain' },
  })
  .get('/domains/:domain/rank', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.domainRankParams,
    response: { 200: DomainsModel.domainRankResponse200 },
    detail: { tags: [], description: 'Check domain rank (authority).', operationId: 'domainRank' },
  })
  .get('/domains/:domain/whois', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.whoisParams,
    query: DomainsModel.whoisQuery,
    response: { 200: t.Void() },
    detail: { tags: [], description: 'WHOIS query for a domain', operationId: 'whois' },
  })
