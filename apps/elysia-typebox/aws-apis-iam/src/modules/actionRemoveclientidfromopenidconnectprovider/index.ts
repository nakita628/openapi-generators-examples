import { Elysia, t } from 'elysia'
import { ActionRemoveclientidfromopenidconnectproviderModel } from './model'

export const actionRemoveclientidfromopenidconnectprovider = new Elysia()
  .get('/#Action=RemoveClientIDFromOpenIDConnectProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRemoveclientidfromopenidconnectproviderModel.GET_RemoveClientIDFromOpenIDConnectProviderQuery,
    headers:
      ActionRemoveclientidfromopenidconnectproviderModel.GET_RemoveClientIDFromOpenIDConnectProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified client ID (also known as audience) from the list of client IDs registered for the specified IAM OpenID Connect (OIDC) provider resource object.</p> <p>This operation is idempotent; it does not fail or return an error if you try to remove a client ID that does not exist.</p>',
      operationId: 'GET_RemoveClientIDFromOpenIDConnectProvider',
    },
  })
  .post('/#Action=RemoveClientIDFromOpenIDConnectProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRemoveclientidfromopenidconnectproviderModel.POST_RemoveClientIDFromOpenIDConnectProviderQuery,
    headers:
      ActionRemoveclientidfromopenidconnectproviderModel.POST_RemoveClientIDFromOpenIDConnectProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified client ID (also known as audience) from the list of client IDs registered for the specified IAM OpenID Connect (OIDC) provider resource object.</p> <p>This operation is idempotent; it does not fail or return an error if you try to remove a client ID that does not exist.</p>',
      operationId: 'POST_RemoveClientIDFromOpenIDConnectProvider',
    },
  })
