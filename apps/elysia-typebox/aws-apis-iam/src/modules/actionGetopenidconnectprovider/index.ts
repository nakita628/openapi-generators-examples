import { Elysia, t } from 'elysia'
import { ActionGetopenidconnectproviderModel } from './model'

export const actionGetopenidconnectprovider = new Elysia()
  .get('/#Action=GetOpenIDConnectProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetopenidconnectproviderModel.GET_GetOpenIDConnectProviderQuery,
    headers: ActionGetopenidconnectproviderModel.GET_GetOpenIDConnectProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about the specified OpenID Connect (OIDC) provider resource object in IAM.',
      operationId: 'GET_GetOpenIDConnectProvider',
    },
  })
  .post('/#Action=GetOpenIDConnectProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetopenidconnectproviderModel.POST_GetOpenIDConnectProviderQuery,
    headers: ActionGetopenidconnectproviderModel.POST_GetOpenIDConnectProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about the specified OpenID Connect (OIDC) provider resource object in IAM.',
      operationId: 'POST_GetOpenIDConnectProvider',
    },
  })
