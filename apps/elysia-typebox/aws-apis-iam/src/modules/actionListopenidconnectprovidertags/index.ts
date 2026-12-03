import { Elysia, t } from 'elysia'
import { ActionListopenidconnectprovidertagsModel } from './model'

export const actionListopenidconnectprovidertags = new Elysia()
  .get('/#Action=ListOpenIDConnectProviderTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListopenidconnectprovidertagsModel.GET_ListOpenIDConnectProviderTagsQuery,
    headers: ActionListopenidconnectprovidertagsModel.GET_ListOpenIDConnectProviderTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the tags that are attached to the specified OpenID Connect (OIDC)-compatible identity provider. The returned list of tags is sorted by tag key. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html">About web identity federation</a>.</p> <p>For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_ListOpenIDConnectProviderTags',
    },
  })
  .post('/#Action=ListOpenIDConnectProviderTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListopenidconnectprovidertagsModel.POST_ListOpenIDConnectProviderTagsQuery,
    headers: ActionListopenidconnectprovidertagsModel.POST_ListOpenIDConnectProviderTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the tags that are attached to the specified OpenID Connect (OIDC)-compatible identity provider. The returned list of tags is sorted by tag key. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html">About web identity federation</a>.</p> <p>For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_ListOpenIDConnectProviderTags',
    },
  })
