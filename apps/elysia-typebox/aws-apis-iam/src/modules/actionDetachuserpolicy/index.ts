import { Elysia, t } from 'elysia'
import { ActionDetachuserpolicyModel } from './model'

export const actionDetachuserpolicy = new Elysia()
  .get('/#Action=DetachUserPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachuserpolicyModel.GET_DetachUserPolicyQuery,
    headers: ActionDetachuserpolicyModel.GET_DetachUserPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified managed policy from the specified user.</p> <p>A user can also have inline policies embedded with it. To delete an inline policy, use <a>DeleteUserPolicy</a>. For information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_DetachUserPolicy',
    },
  })
  .post('/#Action=DetachUserPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachuserpolicyModel.POST_DetachUserPolicyQuery,
    headers: ActionDetachuserpolicyModel.POST_DetachUserPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified managed policy from the specified user.</p> <p>A user can also have inline policies embedded with it. To delete an inline policy, use <a>DeleteUserPolicy</a>. For information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_DetachUserPolicy',
    },
  })
