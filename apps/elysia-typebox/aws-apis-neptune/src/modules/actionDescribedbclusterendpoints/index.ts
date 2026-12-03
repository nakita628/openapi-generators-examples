import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbclusterendpointsModel } from './model'

export const actionDescribedbclusterendpoints = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBClusterEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclusterendpointsModel.GET_DescribeDBClusterEndpointsQuery,
    headers: ActionDescribedbclusterendpointsModel.GET_DescribeDBClusterEndpointsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about endpoints for an Amazon Neptune DB cluster.</p> <note> <p>This operation can also return information for Amazon RDS clusters and Amazon DocDB clusters.</p> </note>',
      operationId: 'GET_DescribeDBClusterEndpoints',
    },
  })
  .post('/#Action=DescribeDBClusterEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclusterendpointsModel.POST_DescribeDBClusterEndpointsQuery,
    headers: ActionDescribedbclusterendpointsModel.POST_DescribeDBClusterEndpointsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about endpoints for an Amazon Neptune DB cluster.</p> <note> <p>This operation can also return information for Amazon RDS clusters and Amazon DocDB clusters.</p> </note>',
      operationId: 'POST_DescribeDBClusterEndpoints',
    },
  })
