import { Elysia, t } from 'elysia'
import { ActionListattacheduserpoliciesModel } from './model'

export const actionListattacheduserpolicies = new Elysia()
  .get('/#Action=ListAttachedUserPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListattacheduserpoliciesModel.GET_ListAttachedUserPoliciesQuery,
    headers: ActionListattacheduserpoliciesModel.GET_ListAttachedUserPoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists all managed policies that are attached to the specified IAM user.</p> <p>An IAM user can also have inline policies embedded with it. To list the inline policies for a user, use <a>ListUserPolicies</a>. For information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters. You can use the <code>PathPrefix</code> parameter to limit the list of policies to only those matching the specified path prefix. If there are no policies attached to the specified group (or none that match the specified path prefix), the operation returns an empty list.</p>',
      operationId: 'GET_ListAttachedUserPolicies',
    },
  })
  .post('/#Action=ListAttachedUserPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListattacheduserpoliciesModel.POST_ListAttachedUserPoliciesQuery,
    headers: ActionListattacheduserpoliciesModel.POST_ListAttachedUserPoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists all managed policies that are attached to the specified IAM user.</p> <p>An IAM user can also have inline policies embedded with it. To list the inline policies for a user, use <a>ListUserPolicies</a>. For information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters. You can use the <code>PathPrefix</code> parameter to limit the list of policies to only those matching the specified path prefix. If there are no policies attached to the specified group (or none that match the specified path prefix), the operation returns an empty list.</p>',
      operationId: 'POST_ListAttachedUserPolicies',
    },
  })
