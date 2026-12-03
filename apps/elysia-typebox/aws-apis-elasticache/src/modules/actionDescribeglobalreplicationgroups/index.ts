import { Elysia, t } from 'elysia'
import { ActionDescribeglobalreplicationgroupsModel } from './model'

export const actionDescribeglobalreplicationgroups = new Elysia()
  .get('/#Action=DescribeGlobalReplicationGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeglobalreplicationgroupsModel.GET_DescribeGlobalReplicationGroupsQuery,
    headers: ActionDescribeglobalreplicationgroupsModel.GET_DescribeGlobalReplicationGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about a particular global replication group. If no identifier is specified, returns information about all Global datastores. ',
      operationId: 'GET_DescribeGlobalReplicationGroups',
    },
  })
  .post('/#Action=DescribeGlobalReplicationGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeglobalreplicationgroupsModel.POST_DescribeGlobalReplicationGroupsQuery,
    headers: ActionDescribeglobalreplicationgroupsModel.POST_DescribeGlobalReplicationGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about a particular global replication group. If no identifier is specified, returns information about all Global datastores. ',
      operationId: 'POST_DescribeGlobalReplicationGroups',
    },
  })
