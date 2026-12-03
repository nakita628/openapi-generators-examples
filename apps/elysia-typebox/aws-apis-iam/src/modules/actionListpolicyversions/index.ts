import { Elysia, t } from 'elysia'
import { ActionListpolicyversionsModel } from './model'

export const actionListpolicyversions = new Elysia()
  .get('/#Action=ListPolicyVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListpolicyversionsModel.GET_ListPolicyVersionsQuery,
    headers: ActionListpolicyversionsModel.GET_ListPolicyVersionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists information about the versions of the specified managed policy, including the version that is currently set as the policy\'s default version.</p> <p>For more information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_ListPolicyVersions',
    },
  })
  .post('/#Action=ListPolicyVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListpolicyversionsModel.POST_ListPolicyVersionsQuery,
    headers: ActionListpolicyversionsModel.POST_ListPolicyVersionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists information about the versions of the specified managed policy, including the version that is currently set as the policy\'s default version.</p> <p>For more information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_ListPolicyVersions',
    },
  })
