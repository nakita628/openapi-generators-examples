import { Elysia, t } from 'elysia'
import { ActionDeletepolicyversionModel } from './model'

export const actionDeletepolicyversion = new Elysia()
  .get('/#Action=DeletePolicyVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletepolicyversionModel.GET_DeletePolicyVersionQuery,
    headers: ActionDeletepolicyversionModel.GET_DeletePolicyVersionHeaders,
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
        '<p>Deletes the specified version from the specified managed policy.</p> <p>You cannot delete the default version from a policy using this operation. To delete the default version from a policy, use <a>DeletePolicy</a>. To find out which version of a policy is marked as the default version, use <a>ListPolicyVersions</a>.</p> <p>For information about versions for managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_DeletePolicyVersion',
    },
  })
  .post('/#Action=DeletePolicyVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletepolicyversionModel.POST_DeletePolicyVersionQuery,
    headers: ActionDeletepolicyversionModel.POST_DeletePolicyVersionHeaders,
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
        '<p>Deletes the specified version from the specified managed policy.</p> <p>You cannot delete the default version from a policy using this operation. To delete the default version from a policy, use <a>DeletePolicy</a>. To find out which version of a policy is marked as the default version, use <a>ListPolicyVersions</a>.</p> <p>For information about versions for managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_DeletePolicyVersion',
    },
  })
