import { Elysia, t } from 'elysia'
import { ActionDescribeclustersubnetgroupsModel } from './model'

export const actionDescribeclustersubnetgroups = new Elysia()
  .get('/#Action=DescribeClusterSubnetGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclustersubnetgroupsModel.GET_DescribeClusterSubnetGroupsQuery,
    headers: ActionDescribeclustersubnetgroupsModel.GET_DescribeClusterSubnetGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns one or more cluster subnet group objects, which contain metadata about your cluster subnet groups. By default, this operation returns information about all cluster subnet groups that are defined in your Amazon Web Services account.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all subnet groups that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all subnet groups that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, subnet groups are returned regardless of whether they have tag keys or values associated with them.</p>',
      operationId: 'GET_DescribeClusterSubnetGroups',
    },
  })
  .post('/#Action=DescribeClusterSubnetGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclustersubnetgroupsModel.POST_DescribeClusterSubnetGroupsQuery,
    headers: ActionDescribeclustersubnetgroupsModel.POST_DescribeClusterSubnetGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns one or more cluster subnet group objects, which contain metadata about your cluster subnet groups. By default, this operation returns information about all cluster subnet groups that are defined in your Amazon Web Services account.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all subnet groups that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all subnet groups that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, subnet groups are returned regardless of whether they have tag keys or values associated with them.</p>',
      operationId: 'POST_DescribeClusterSubnetGroups',
    },
  })
