import { Elysia, t } from 'elysia'
import { PaginationSchema } from '../../components/schemas'
import { V4Model } from './model'

export const v4 = new Elysia()
  .model({ Pagination: PaginationSchema })
  .get('/v4/aliases', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.listAliasesQuery,
    response: { 200: V4Model.listAliasesResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['aliases'],
      summary: 'List aliases',
      description:
        'Retrieves a list of aliases for the authenticated User or Team. When `domain` is provided, only aliases for that domain will be returned. When `projectId` is provided, it will only return the given project aliases.',
      operationId: 'listAliases',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v4/aliases/:idOrAlias', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.getAliasParams,
    query: V4Model.getAliasQuery,
    response: { 200: V4Model.getAliasResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['aliases'],
      summary: 'Get an Alias',
      description: 'Retrieves an Alias for the given host name or alias ID.',
      operationId: 'getAlias',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v4/domains', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V4Model.createOrTransferDomainQuery,
    body: V4Model.createOrTransferDomainBody,
    response: {
      200: V4Model.createOrTransferDomainResponse200,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['domains'],
      summary: 'Register or transfer-in a new Domain',
      description:
        'This endpoint is used for registering a new domain name with Vercel for the authenticating user, and also for initiating a domain transfer request from an external Registrar to Vercel.',
      operationId: 'createOrTransferDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v4/domains/buy', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V4Model.buyDomainQuery,
    body: V4Model.buyDomainBody,
    response: {
      201: V4Model.buyDomainResponse201,
      400: t.Void(),
      403: t.Void(),
      409: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['domains'],
      summary: 'Purchase a domain',
      description: 'Allows to purchase the specified domain.',
      operationId: 'buyDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v4/domains/price', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.checkDomainPriceQuery,
    response: { 200: V4Model.checkDomainPriceResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['domains'],
      summary: 'Check the price for a domain',
      description: 'Check the price to purchase a domain and how long a single purchase period is.',
      operationId: 'checkDomainPrice',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v4/domains/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.checkDomainStatusQuery,
    response: { 200: V4Model.checkDomainStatusResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['domains'],
      summary: 'Check a Domain Availability',
      description: 'Check if a domain name is available for purchase.',
      operationId: 'checkDomainStatus',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v4/domains/:domain/records', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.getRecordsParams,
    query: V4Model.getRecordsQuery,
    response: {
      200: V4Model.getRecordsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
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
