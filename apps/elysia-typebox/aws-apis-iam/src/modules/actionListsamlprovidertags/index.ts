import { Elysia, t } from 'elysia'
import { ActionListsamlprovidertagsModel } from './model'

export const actionListsamlprovidertags = new Elysia()
  .get('/#Action=ListSAMLProviderTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsamlprovidertagsModel.GET_ListSAMLProviderTagsQuery,
    headers: ActionListsamlprovidertagsModel.GET_ListSAMLProviderTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the tags that are attached to the specified Security Assertion Markup Language (SAML) identity provider. The returned list of tags is sorted by tag key. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_saml.html">About SAML 2.0-based federation</a>.</p> <p>For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_ListSAMLProviderTags',
    },
  })
  .post('/#Action=ListSAMLProviderTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsamlprovidertagsModel.POST_ListSAMLProviderTagsQuery,
    headers: ActionListsamlprovidertagsModel.POST_ListSAMLProviderTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the tags that are attached to the specified Security Assertion Markup Language (SAML) identity provider. The returned list of tags is sorted by tag key. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_saml.html">About SAML 2.0-based federation</a>.</p> <p>For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_ListSAMLProviderTags',
    },
  })
