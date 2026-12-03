import { Elysia, t } from 'elysia'
import { ActionListgroupsforuserModel } from './model'

export const actionListgroupsforuser = new Elysia()
  .get('/#Action=ListGroupsForUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListgroupsforuserModel.GET_ListGroupsForUserQuery,
    headers: ActionListgroupsforuserModel.GET_ListGroupsForUserHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the IAM groups that the specified IAM user belongs to.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'GET_ListGroupsForUser',
    },
  })
  .post('/#Action=ListGroupsForUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListgroupsforuserModel.POST_ListGroupsForUserQuery,
    headers: ActionListgroupsforuserModel.POST_ListGroupsForUserHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the IAM groups that the specified IAM user belongs to.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'POST_ListGroupsForUser',
    },
  })
