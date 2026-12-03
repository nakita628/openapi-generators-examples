import { Elysia, t } from 'elysia'
import { ActionAddclientidtoopenidconnectproviderModel } from './model'

export const actionAddclientidtoopenidconnectprovider = new Elysia()
  .get('/#Action=AddClientIDToOpenIDConnectProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAddclientidtoopenidconnectproviderModel.GET_AddClientIDToOpenIDConnectProviderQuery,
    headers:
      ActionAddclientidtoopenidconnectproviderModel.GET_AddClientIDToOpenIDConnectProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds a new client ID (also known as audience) to the list of client IDs already registered for the specified IAM OpenID Connect (OIDC) provider resource.</p> <p>This operation is idempotent; it does not fail or return an error if you add an existing client ID to the provider.</p>',
      operationId: 'GET_AddClientIDToOpenIDConnectProvider',
    },
  })
  .post('/#Action=AddClientIDToOpenIDConnectProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAddclientidtoopenidconnectproviderModel.POST_AddClientIDToOpenIDConnectProviderQuery,
    headers:
      ActionAddclientidtoopenidconnectproviderModel.POST_AddClientIDToOpenIDConnectProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds a new client ID (also known as audience) to the list of client IDs already registered for the specified IAM OpenID Connect (OIDC) provider resource.</p> <p>This operation is idempotent; it does not fail or return an error if you add an existing client ID to the provider.</p>',
      operationId: 'POST_AddClientIDToOpenIDConnectProvider',
    },
  })
