import { Elysia, t } from 'elysia'
import { ActionDeleteopenidconnectproviderModel } from './model'

export const actionDeleteopenidconnectprovider = new Elysia()
  .get('/#Action=DeleteOpenIDConnectProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteopenidconnectproviderModel.GET_DeleteOpenIDConnectProviderQuery,
    headers: ActionDeleteopenidconnectproviderModel.GET_DeleteOpenIDConnectProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an OpenID Connect identity provider (IdP) resource object in IAM.</p> <p>Deleting an IAM OIDC provider resource does not update any roles that reference the provider as a principal in their trust policies. Any attempt to assume a role that references a deleted provider fails.</p> <p>This operation is idempotent; it does not fail or return an error if you call the operation for a provider that does not exist.</p>',
      operationId: 'GET_DeleteOpenIDConnectProvider',
    },
  })
  .post('/#Action=DeleteOpenIDConnectProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteopenidconnectproviderModel.POST_DeleteOpenIDConnectProviderQuery,
    headers: ActionDeleteopenidconnectproviderModel.POST_DeleteOpenIDConnectProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an OpenID Connect identity provider (IdP) resource object in IAM.</p> <p>Deleting an IAM OIDC provider resource does not update any roles that reference the provider as a principal in their trust policies. Any attempt to assume a role that references a deleted provider fails.</p> <p>This operation is idempotent; it does not fail or return an error if you call the operation for a provider that does not exist.</p>',
      operationId: 'POST_DeleteOpenIDConnectProvider',
    },
  })
