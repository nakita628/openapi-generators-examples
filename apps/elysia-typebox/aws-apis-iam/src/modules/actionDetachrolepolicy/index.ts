import { Elysia, t } from 'elysia'
import { ActionDetachrolepolicyModel } from './model'

export const actionDetachrolepolicy = new Elysia()
  .get('/#Action=DetachRolePolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachrolepolicyModel.GET_DetachRolePolicyQuery,
    headers: ActionDetachrolepolicyModel.GET_DetachRolePolicyHeaders,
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
        '<p>Removes the specified managed policy from the specified role.</p> <p>A role can also have inline policies embedded with it. To delete an inline policy, use <a>DeleteRolePolicy</a>. For information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_DetachRolePolicy',
    },
  })
  .post('/#Action=DetachRolePolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachrolepolicyModel.POST_DetachRolePolicyQuery,
    headers: ActionDetachrolepolicyModel.POST_DetachRolePolicyHeaders,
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
        '<p>Removes the specified managed policy from the specified role.</p> <p>A role can also have inline policies embedded with it. To delete an inline policy, use <a>DeleteRolePolicy</a>. For information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_DetachRolePolicy',
    },
  })
