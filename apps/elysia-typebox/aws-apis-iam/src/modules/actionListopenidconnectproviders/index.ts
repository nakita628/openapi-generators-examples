import { Elysia, t } from 'elysia'
import { ActionListopenidconnectprovidersModel } from './model'

export const actionListopenidconnectproviders = new Elysia()
  .get('/#Action=ListOpenIDConnectProviders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListopenidconnectprovidersModel.GET_ListOpenIDConnectProvidersQuery,
    headers: ActionListopenidconnectprovidersModel.GET_ListOpenIDConnectProvidersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists information about the IAM OpenID Connect (OIDC) provider resource objects defined in the Amazon Web Services account.</p> <note> <p>IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for an OIDC provider, see <a>GetOpenIDConnectProvider</a>.</p> </note>',
      operationId: 'GET_ListOpenIDConnectProviders',
    },
  })
  .post('/#Action=ListOpenIDConnectProviders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListopenidconnectprovidersModel.POST_ListOpenIDConnectProvidersQuery,
    headers: ActionListopenidconnectprovidersModel.POST_ListOpenIDConnectProvidersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists information about the IAM OpenID Connect (OIDC) provider resource objects defined in the Amazon Web Services account.</p> <note> <p>IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for an OIDC provider, see <a>GetOpenIDConnectProvider</a>.</p> </note>',
      operationId: 'POST_ListOpenIDConnectProviders',
    },
  })
