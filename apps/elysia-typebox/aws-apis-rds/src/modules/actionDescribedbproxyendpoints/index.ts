import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbproxyendpointsModel } from './model'

export const actionDescribedbproxyendpoints = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBProxyEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbproxyendpointsModel.GET_DescribeDBProxyEndpointsQuery,
    headers: ActionDescribedbproxyendpointsModel.GET_DescribeDBProxyEndpointsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about DB proxy endpoints.',
      operationId: 'GET_DescribeDBProxyEndpoints',
    },
  })
  .post('/#Action=DescribeDBProxyEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbproxyendpointsModel.POST_DescribeDBProxyEndpointsQuery,
    headers: ActionDescribedbproxyendpointsModel.POST_DescribeDBProxyEndpointsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about DB proxy endpoints.',
      operationId: 'POST_DescribeDBProxyEndpoints',
    },
  })
