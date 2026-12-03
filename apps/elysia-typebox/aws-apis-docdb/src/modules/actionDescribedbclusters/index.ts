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
        'Returns information about provisioned Amazon DocumentDB clusters. This API operation supports pagination. For certain management features such as cluster and instance lifecycle management, Amazon DocumentDB leverages operational technology that is shared with Amazon RDS and Amazon Neptune. Use the <code>filterName=engine,Values=docdb</code> filter parameter to return only Amazon DocumentDB clusters.',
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
        'Returns information about provisioned Amazon DocumentDB clusters. This API operation supports pagination. For certain management features such as cluster and instance lifecycle management, Amazon DocumentDB leverages operational technology that is shared with Amazon RDS and Amazon Neptune. Use the <code>filterName=engine,Values=docdb</code> filter parameter to return only Amazon DocumentDB clusters.',
      operationId: 'POST_DescribeDBClusters',
    },
  })
