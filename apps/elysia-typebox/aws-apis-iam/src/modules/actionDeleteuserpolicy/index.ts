import { Elysia, t } from 'elysia'
import { ActionDeleteuserpolicyModel } from './model'

export const actionDeleteuserpolicy = new Elysia()
  .get('/#Action=DeleteUserPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteuserpolicyModel.GET_DeleteUserPolicyQuery,
    headers: ActionDeleteuserpolicyModel.GET_DeleteUserPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified inline policy that is embedded in the specified IAM user.</p> <p>A user can also have managed policies attached to it. To detach a managed policy from a user, use <a>DetachUserPolicy</a>. For more information about policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_DeleteUserPolicy',
    },
  })
  .post('/#Action=DeleteUserPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteuserpolicyModel.POST_DeleteUserPolicyQuery,
    headers: ActionDeleteuserpolicyModel.POST_DeleteUserPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified inline policy that is embedded in the specified IAM user.</p> <p>A user can also have managed policies attached to it. To detach a managed policy from a user, use <a>DetachUserPolicy</a>. For more information about policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_DeleteUserPolicy',
    },
  })
