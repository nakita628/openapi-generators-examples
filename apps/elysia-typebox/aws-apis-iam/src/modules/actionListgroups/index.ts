import { Elysia, t } from 'elysia'
import { ActionListgroupsModel } from './model'

export const actionListgroups = new Elysia()
  .get('/#Action=ListGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListgroupsModel.GET_ListGroupsQuery,
    headers: ActionListgroupsModel.GET_ListGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the IAM groups that have the specified path prefix.</p> <p> You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'GET_ListGroups',
    },
  })
  .post('/#Action=ListGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListgroupsModel.POST_ListGroupsQuery,
    headers: ActionListgroupsModel.POST_ListGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the IAM groups that have the specified path prefix.</p> <p> You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'POST_ListGroups',
    },
  })
