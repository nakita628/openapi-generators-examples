import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbclustersModel } from './model'

export const actionDescribedbclusters = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBClusters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclustersModel.GET_DescribeDBClustersQuery,
    headers: ActionDescribedbclustersModel.GET_DescribeDBClustersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about provisioned DB clusters, and supports pagination.</p> <note> <p>This operation can also return information for Amazon RDS clusters and Amazon DocDB clusters.</p> </note>',
      operationId: 'GET_DescribeDBClusters',
    },
  })
  .post('/#Action=DescribeDBClusters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclustersModel.POST_DescribeDBClustersQuery,
    headers: ActionDescribedbclustersModel.POST_DescribeDBClustersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about provisioned DB clusters, and supports pagination.</p> <note> <p>This operation can also return information for Amazon RDS clusters and Amazon DocDB clusters.</p> </note>',
      operationId: 'POST_DescribeDBClusters',
    },
  })
