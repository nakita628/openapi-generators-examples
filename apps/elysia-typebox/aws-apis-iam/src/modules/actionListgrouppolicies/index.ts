import { Elysia, t } from 'elysia'
import { ActionListgrouppoliciesModel } from './model'

export const actionListgrouppolicies = new Elysia()
  .get('/#Action=ListGroupPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListgrouppoliciesModel.GET_ListGroupPoliciesQuery,
    headers: ActionListgrouppoliciesModel.GET_ListGroupPoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the names of the inline policies that are embedded in the specified IAM group.</p> <p>An IAM group can also have managed policies attached to it. To list the managed policies that are attached to a group, use <a>ListAttachedGroupPolicies</a>. For more information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters. If there are no inline policies embedded with the specified group, the operation returns an empty list.</p>',
      operationId: 'GET_ListGroupPolicies',
    },
  })
  .post('/#Action=ListGroupPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListgrouppoliciesModel.POST_ListGroupPoliciesQuery,
    headers: ActionListgrouppoliciesModel.POST_ListGroupPoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the names of the inline policies that are embedded in the specified IAM group.</p> <p>An IAM group can also have managed policies attached to it. To list the managed policies that are attached to a group, use <a>ListAttachedGroupPolicies</a>. For more information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters. If there are no inline policies embedded with the specified group, the operation returns an empty list.</p>',
      operationId: 'POST_ListGroupPolicies',
    },
  })
