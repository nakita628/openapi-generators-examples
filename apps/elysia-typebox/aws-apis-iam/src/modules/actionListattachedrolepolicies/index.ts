import { Elysia, t } from 'elysia'
import { ActionListattachedrolepoliciesModel } from './model'

export const actionListattachedrolepolicies = new Elysia()
  .get('/#Action=ListAttachedRolePolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListattachedrolepoliciesModel.GET_ListAttachedRolePoliciesQuery,
    headers: ActionListattachedrolepoliciesModel.GET_ListAttachedRolePoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists all managed policies that are attached to the specified IAM role.</p> <p>An IAM role can also have inline policies embedded with it. To list the inline policies for a role, use <a>ListRolePolicies</a>. For information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters. You can use the <code>PathPrefix</code> parameter to limit the list of policies to only those matching the specified path prefix. If there are no policies attached to the specified role (or none that match the specified path prefix), the operation returns an empty list.</p>',
      operationId: 'GET_ListAttachedRolePolicies',
    },
  })
  .post('/#Action=ListAttachedRolePolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListattachedrolepoliciesModel.POST_ListAttachedRolePoliciesQuery,
    headers: ActionListattachedrolepoliciesModel.POST_ListAttachedRolePoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists all managed policies that are attached to the specified IAM role.</p> <p>An IAM role can also have inline policies embedded with it. To list the inline policies for a role, use <a>ListRolePolicies</a>. For information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters. You can use the <code>PathPrefix</code> parameter to limit the list of policies to only those matching the specified path prefix. If there are no policies attached to the specified role (or none that match the specified path prefix), the operation returns an empty list.</p>',
      operationId: 'POST_ListAttachedRolePolicies',
    },
  })
