import { Elysia, t } from 'elysia'
import { ActionUntagsamlproviderModel } from './model'

export const actionUntagsamlprovider = new Elysia()
  .get('/#Action=UntagSAMLProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagsamlproviderModel.GET_UntagSAMLProviderQuery,
    headers: ActionUntagsamlproviderModel.GET_UntagSAMLProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the specified Security Assertion Markup Language (SAML) identity provider in IAM. For more information about these providers, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html">About web identity federation</a>. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_UntagSAMLProvider',
    },
  })
  .post('/#Action=UntagSAMLProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagsamlproviderModel.POST_UntagSAMLProviderQuery,
    headers: ActionUntagsamlproviderModel.POST_UntagSAMLProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the specified Security Assertion Markup Language (SAML) identity provider in IAM. For more information about these providers, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html">About web identity federation</a>. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_UntagSAMLProvider',
    },
  })
