import { Elysia, t } from 'elysia'
import { ActionUntagopenidconnectproviderModel } from './model'

export const actionUntagopenidconnectprovider = new Elysia()
  .get('/#Action=UntagOpenIDConnectProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagopenidconnectproviderModel.GET_UntagOpenIDConnectProviderQuery,
    headers: ActionUntagopenidconnectproviderModel.GET_UntagOpenIDConnectProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the specified OpenID Connect (OIDC)-compatible identity provider in IAM. For more information about OIDC providers, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html">About web identity federation</a>. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_UntagOpenIDConnectProvider',
    },
  })
  .post('/#Action=UntagOpenIDConnectProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagopenidconnectproviderModel.POST_UntagOpenIDConnectProviderQuery,
    headers: ActionUntagopenidconnectproviderModel.POST_UntagOpenIDConnectProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the specified OpenID Connect (OIDC)-compatible identity provider in IAM. For more information about OIDC providers, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html">About web identity federation</a>. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_UntagOpenIDConnectProvider',
    },
  })
