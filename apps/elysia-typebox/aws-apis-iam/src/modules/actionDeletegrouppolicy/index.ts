import { Elysia, t } from 'elysia'
import { ActionDeletegrouppolicyModel } from './model'

export const actionDeletegrouppolicy = new Elysia()
  .get('/#Action=DeleteGroupPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletegrouppolicyModel.GET_DeleteGroupPolicyQuery,
    headers: ActionDeletegrouppolicyModel.GET_DeleteGroupPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified inline policy that is embedded in the specified IAM group.</p> <p>A group can also have managed policies attached to it. To detach a managed policy from a group, use <a>DetachGroupPolicy</a>. For more information about policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_DeleteGroupPolicy',
    },
  })
  .post('/#Action=DeleteGroupPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletegrouppolicyModel.POST_DeleteGroupPolicyQuery,
    headers: ActionDeletegrouppolicyModel.POST_DeleteGroupPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified inline policy that is embedded in the specified IAM group.</p> <p>A group can also have managed policies attached to it. To detach a managed policy from a group, use <a>DetachGroupPolicy</a>. For more information about policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_DeleteGroupPolicy',
    },
  })
