import { Elysia, t } from 'elysia'
import { ActionDescribereplicationgroupsModel } from './model'

export const actionDescribereplicationgroups = new Elysia()
  .get('/#Action=DescribeReplicationGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereplicationgroupsModel.GET_DescribeReplicationGroupsQuery,
    headers: ActionDescribereplicationgroupsModel.GET_DescribeReplicationGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about a particular replication group. If no identifier is specified, <code>DescribeReplicationGroups</code> returns information about all replication groups.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      operationId: 'GET_DescribeReplicationGroups',
    },
  })
  .post('/#Action=DescribeReplicationGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereplicationgroupsModel.POST_DescribeReplicationGroupsQuery,
    headers: ActionDescribereplicationgroupsModel.POST_DescribeReplicationGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about a particular replication group. If no identifier is specified, <code>DescribeReplicationGroups</code> returns information about all replication groups.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      operationId: 'POST_DescribeReplicationGroups',
    },
  })
