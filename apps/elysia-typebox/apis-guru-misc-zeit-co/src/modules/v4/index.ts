import { Elysia } from 'elysia'
import { V4Model } from './model'

export const v4 = new Elysia()
  .get('/v4/domains', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.getDomainsQuery,
    response: { 200: V4Model.getDomainsResponse200 },
    detail: {
      tags: ['domains'],
      summary: 'Gets a list of domains registered for the authenticating user.',
      operationId: 'getDomains',
    },
  })
  .get('/v4/domains/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.getDomainParams,
    query: V4Model.getDomainQuery,
    response: { 200: V4Model.getDomainResponse200, 404: V4Model.getDomainResponse404 },
    detail: {
      tags: ['domains'],
      summary: 'Get a domain for the authenticated user by name',
      operationId: 'getDomain',
    },
  })
