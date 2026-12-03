import { Elysia, t } from 'elysia'
import { ActionCreatepolicyversionModel } from './model'

export const actionCreatepolicyversion = new Elysia()
  .get('/#Action=CreatePolicyVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatepolicyversionModel.GET_CreatePolicyVersionQuery,
    headers: ActionCreatepolicyversionModel.GET_CreatePolicyVersionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new version of the specified managed policy. To update a managed policy, you create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must delete an existing version using <a>DeletePolicyVersion</a> before you create a new version.</p> <p>Optionally, you can set the new version as the policy\'s default version. The default version is the version that is in effect for the IAM users, groups, and roles to which the policy is attached.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_CreatePolicyVersion',
    },
  })
  .post('/#Action=CreatePolicyVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatepolicyversionModel.POST_CreatePolicyVersionQuery,
    headers: ActionCreatepolicyversionModel.POST_CreatePolicyVersionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new version of the specified managed policy. To update a managed policy, you create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must delete an existing version using <a>DeletePolicyVersion</a> before you create a new version.</p> <p>Optionally, you can set the new version as the policy\'s default version. The default version is the version that is in effect for the IAM users, groups, and roles to which the policy is attached.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_CreatePolicyVersion',
    },
  })
