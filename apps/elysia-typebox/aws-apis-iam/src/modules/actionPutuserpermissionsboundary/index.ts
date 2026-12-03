import { Elysia, t } from 'elysia'
import { ActionPutuserpermissionsboundaryModel } from './model'

export const actionPutuserpermissionsboundary = new Elysia()
  .get('/#Action=PutUserPermissionsBoundary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutuserpermissionsboundaryModel.GET_PutUserPermissionsBoundaryQuery,
    headers: ActionPutuserpermissionsboundaryModel.GET_PutUserPermissionsBoundaryHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds or updates the policy that is specified as the IAM user\'s permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a user. Use the boundary to control the maximum permissions that the user can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the user.</p> <important> <p>Policies that are used as permissions boundaries do not provide permissions. You must also attach a permissions policy to the user. To learn how the effective permissions for a user are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html">IAM JSON policy evaluation logic</a> in the IAM User Guide. </p> </important>',
      operationId: 'GET_PutUserPermissionsBoundary',
    },
  })
  .post('/#Action=PutUserPermissionsBoundary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutuserpermissionsboundaryModel.POST_PutUserPermissionsBoundaryQuery,
    headers: ActionPutuserpermissionsboundaryModel.POST_PutUserPermissionsBoundaryHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds or updates the policy that is specified as the IAM user\'s permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a user. Use the boundary to control the maximum permissions that the user can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the user.</p> <important> <p>Policies that are used as permissions boundaries do not provide permissions. You must also attach a permissions policy to the user. To learn how the effective permissions for a user are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html">IAM JSON policy evaluation logic</a> in the IAM User Guide. </p> </important>',
      operationId: 'POST_PutUserPermissionsBoundary',
    },
  })
