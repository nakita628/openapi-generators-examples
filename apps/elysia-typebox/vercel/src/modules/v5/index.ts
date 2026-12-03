import { Elysia, t } from 'elysia'
import { AuthTokenSchema, PaginationSchema } from '../../components/schemas'
import { V5Model } from './model'

export const v5 = new Elysia()
  .model({ AuthToken: AuthTokenSchema, Pagination: PaginationSchema })
  .get('/v5/domains/:domain/records', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V5Model.getRecordsParams,
    query: V5Model.getRecordsQuery,
    response: {
      200: V5Model.getRecordsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['dns'],
      summary: 'List existing DNS records',
      description:
        'Retrieves a list of DNS records created for a domain name. By default it returns 20 records if no limit is provided. The rest can be retrieved using the pagination options.',
      operationId: 'getRecords',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v5/domains/:domain', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V5Model.getDomainParams,
    query: V5Model.getDomainQuery,
    response: {
      200: V5Model.getDomainResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['domains'],
      summary: 'Get Information for a Single Domain',
      description: 'Get information for a single domain in an account or team.',
      operationId: 'getDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v5/domains', ({ query }) => { throw new Error('Not implemented') }, {
    query: V5Model.getDomainsQuery,
    response: {
      200: V5Model.getDomainsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['domains'],
      summary: 'List all the domains',
      description:
        'Retrieves a list of domains registered for the authenticated user or team. By default it returns the last 20 domains if no limit is provided.',
      operationId: 'getDomains',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v5/user/tokens/:tokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V5Model.getAuthTokenParams,
    response: {
      200: V5Model.getAuthTokenResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['authentication'],
      summary: 'Get Auth Token Metadata',
      description:
        'Retrieve metadata about an authentication token belonging to the currently authenticated User.',
      operationId: 'getAuthToken',
      security: [{ bearerToken: [] }],
    },
  })
