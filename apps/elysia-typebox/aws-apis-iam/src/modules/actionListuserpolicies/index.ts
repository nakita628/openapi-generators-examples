import { Elysia, t } from 'elysia'
import { ActionListuserpoliciesModel } from './model'

export const actionListuserpolicies = new Elysia()
  .get('/#Action=ListUserPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListuserpoliciesModel.GET_ListUserPoliciesQuery,
    headers: ActionListuserpoliciesModel.GET_ListUserPoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the names of the inline policies embedded in the specified IAM user.</p> <p>An IAM user can also have managed policies attached to it. To list the managed policies that are attached to a user, use <a>ListAttachedUserPolicies</a>. For more information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters. If there are no inline policies embedded with the specified user, the operation returns an empty list.</p>',
      operationId: 'GET_ListUserPolicies',
    },
  })
  .post('/#Action=ListUserPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListuserpoliciesModel.POST_ListUserPoliciesQuery,
    headers: ActionListuserpoliciesModel.POST_ListUserPoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the names of the inline policies embedded in the specified IAM user.</p> <p>An IAM user can also have managed policies attached to it. To list the managed policies that are attached to a user, use <a>ListAttachedUserPolicies</a>. For more information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters. If there are no inline policies embedded with the specified user, the operation returns an empty list.</p>',
      operationId: 'POST_ListUserPolicies',
    },
  })
