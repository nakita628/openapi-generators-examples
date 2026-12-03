import { Elysia, t } from 'elysia'
import { AccessTokensModel } from './model'

export const accessTokens = new Elysia()
  .get('/access-tokens/:accessTokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccessTokensModel.getAccessTokensByAccessTokensParams,
    query: AccessTokensModel.getAccessTokensByAccessTokensQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Reads the properties for a set of access tokens.\n \n{accessTokens} can contain up to 20 access tokens. These are obtained by authenticating a user using OAuth 2.0.\n \nThis method returns a list of access_tokens.\n',
      operationId: 'getAccessTokensByAccessTokens',
    },
  })
  .get('/access-tokens/:accessTokens/invalidate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccessTokensModel.getAccessTokensByAccessTokensInvalidateParams,
    query: AccessTokensModel.getAccessTokensByAccessTokensInvalidateQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Immediately expires the access tokens passed. This method is meant to allow an application to discard any active access tokens it no longer needs.\n \n{accessTokens} can contain up to 20 access tokens. These are obtained by authenticating a user using OAuth 2.0.\n \nThis method returns a list of access_tokens.\n',
      operationId: 'getAccessTokensByAccessTokensInvalidate',
    },
  })
