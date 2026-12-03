import { Elysia, t } from 'elysia'
import { ActionDetachgrouppolicyModel } from './model'

export const actionDetachgrouppolicy = new Elysia()
  .get('/#Action=DetachGroupPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachgrouppolicyModel.GET_DetachGroupPolicyQuery,
    headers: ActionDetachgrouppolicyModel.GET_DetachGroupPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified managed policy from the specified IAM group.</p> <p>A group can also have inline policies embedded with it. To delete an inline policy, use <a>DeleteGroupPolicy</a>. For information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_DetachGroupPolicy',
    },
  })
  .post('/#Action=DetachGroupPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachgrouppolicyModel.POST_DetachGroupPolicyQuery,
    headers: ActionDetachgrouppolicyModel.POST_DetachGroupPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified managed policy from the specified IAM group.</p> <p>A group can also have inline policies embedded with it. To delete an inline policy, use <a>DeleteGroupPolicy</a>. For information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_DetachGroupPolicy',
    },
  })
