import { Elysia, t } from 'elysia'
import { ActionDeleterolepolicyModel } from './model'

export const actionDeleterolepolicy = new Elysia()
  .get('/#Action=DeleteRolePolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleterolepolicyModel.GET_DeleteRolePolicyQuery,
    headers: ActionDeleterolepolicyModel.GET_DeleteRolePolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified inline policy that is embedded in the specified IAM role.</p> <p>A role can also have managed policies attached to it. To detach a managed policy from a role, use <a>DetachRolePolicy</a>. For more information about policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_DeleteRolePolicy',
    },
  })
  .post('/#Action=DeleteRolePolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleterolepolicyModel.POST_DeleteRolePolicyQuery,
    headers: ActionDeleterolepolicyModel.POST_DeleteRolePolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified inline policy that is embedded in the specified IAM role.</p> <p>A role can also have managed policies attached to it. To detach a managed policy from a role, use <a>DetachRolePolicy</a>. For more information about policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_DeleteRolePolicy',
    },
  })
