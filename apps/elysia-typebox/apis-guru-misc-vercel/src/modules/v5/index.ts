import { Elysia, t } from 'elysia'
import { AuthTokenSchema, PaginationSchema } from '../../components/schemas'
import { V5Model } from './model'

export const v5 = new Elysia()
  .model({ AuthToken: AuthTokenSchema, Pagination: PaginationSchema })
  .get('/v5/domains', ({ query }) => { throw new Error('Not implemented') }, {
    query: V5Model.getDomainsQuery,
    response: { 200: V5Model.getDomainsResponse200, 400: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['domains'],
      summary: 'List all the domains',
      description:
        'Retrieves a list of domains registered for the authenticating user. By default it returns the last 20 domains if no limit is provided.',
      operationId: 'getDomains',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v5/domains/:domain', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V5Model.getDomainParams,
    query: V5Model.getDomainQuery,
    response: { 200: V5Model.getDomainResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['domains'],
      summary: 'Get Information for a Single Domain',
      description: 'Get information for a single domain in an account or team.',
      operationId: 'getDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v5/user/tokens', () => { throw new Error('Not implemented') }, {
    response: { 200: V5Model.listAuthTokensResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['authentication'],
      summary: 'List Auth Tokens',
      description: "Retrieve a list of the current User's authentication tokens.",
      operationId: 'listAuthTokens',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v5/user/tokens/:tokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V5Model.getAuthTokenParams,
    response: { 200: V5Model.getAuthTokenResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['authentication'],
      summary: 'Get Auth Token Metadata',
      description:
        'Retrieve metadata about an authentication token belonging to the currently authenticated User.',
      operationId: 'getAuthToken',
      security: [{ bearerToken: [] }],
    },
  })
