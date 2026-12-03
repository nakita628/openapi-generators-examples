import { Elysia, t } from 'elysia'
import { ActionListrolepoliciesModel } from './model'

export const actionListrolepolicies = new Elysia()
  .get('/#Action=ListRolePolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListrolepoliciesModel.GET_ListRolePoliciesQuery,
    headers: ActionListrolepoliciesModel.GET_ListRolePoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the names of the inline policies that are embedded in the specified IAM role.</p> <p>An IAM role can also have managed policies attached to it. To list the managed policies that are attached to a role, use <a>ListAttachedRolePolicies</a>. For more information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters. If there are no inline policies embedded with the specified role, the operation returns an empty list.</p>',
      operationId: 'GET_ListRolePolicies',
    },
  })
  .post('/#Action=ListRolePolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListrolepoliciesModel.POST_ListRolePoliciesQuery,
    headers: ActionListrolepoliciesModel.POST_ListRolePoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the names of the inline policies that are embedded in the specified IAM role.</p> <p>An IAM role can also have managed policies attached to it. To list the managed policies that are attached to a role, use <a>ListAttachedRolePolicies</a>. For more information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters. If there are no inline policies embedded with the specified role, the operation returns an empty list.</p>',
      operationId: 'POST_ListRolePolicies',
    },
  })
