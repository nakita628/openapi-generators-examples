import { Elysia, t } from 'elysia'
import { ActionDescribeusergroupsModel } from './model'

export const actionDescribeusergroups = new Elysia()
  .get('/#Action=DescribeUserGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeusergroupsModel.GET_DescribeUserGroupsQuery,
    headers: ActionDescribeusergroupsModel.GET_DescribeUserGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of user groups.',
      operationId: 'GET_DescribeUserGroups',
    },
  })
  .post('/#Action=DescribeUserGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeusergroupsModel.POST_DescribeUserGroupsQuery,
    headers: ActionDescribeusergroupsModel.POST_DescribeUserGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of user groups.',
      operationId: 'POST_DescribeUserGroups',
    },
  })
