import { Elysia, t } from 'elysia'
import { ActionPutrolepermissionsboundaryModel } from './model'

export const actionPutrolepermissionsboundary = new Elysia()
  .get('/#Action=PutRolePermissionsBoundary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutrolepermissionsboundaryModel.GET_PutRolePermissionsBoundaryQuery,
    headers: ActionPutrolepermissionsboundaryModel.GET_PutRolePermissionsBoundaryHeaders,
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
        '<p>Adds or updates the policy that is specified as the IAM role\'s permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a role. Use the boundary to control the maximum permissions that the role can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the role.</p> <p>You cannot set the boundary for a service-linked role.</p> <important> <p>Policies used as permissions boundaries do not provide permissions. You must also attach a permissions policy to the role. To learn how the effective permissions for a role are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html">IAM JSON policy evaluation logic</a> in the IAM User Guide. </p> </important>',
      operationId: 'GET_PutRolePermissionsBoundary',
    },
  })
  .post('/#Action=PutRolePermissionsBoundary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutrolepermissionsboundaryModel.POST_PutRolePermissionsBoundaryQuery,
    headers: ActionPutrolepermissionsboundaryModel.POST_PutRolePermissionsBoundaryHeaders,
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
        '<p>Adds or updates the policy that is specified as the IAM role\'s permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a role. Use the boundary to control the maximum permissions that the role can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the role.</p> <p>You cannot set the boundary for a service-linked role.</p> <important> <p>Policies used as permissions boundaries do not provide permissions. You must also attach a permissions policy to the role. To learn how the effective permissions for a role are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html">IAM JSON policy evaluation logic</a> in the IAM User Guide. </p> </important>',
      operationId: 'POST_PutRolePermissionsBoundary',
    },
  })
