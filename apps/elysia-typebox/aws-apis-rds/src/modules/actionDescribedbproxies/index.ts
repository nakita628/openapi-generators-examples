import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbproxiesModel } from './model'

export const actionDescribedbproxies = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBProxies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbproxiesModel.GET_DescribeDBProxiesQuery,
    headers: ActionDescribedbproxiesModel.GET_DescribeDBProxiesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about DB proxies.',
      operationId: 'GET_DescribeDBProxies',
    },
  })
  .post('/#Action=DescribeDBProxies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbproxiesModel.POST_DescribeDBProxiesQuery,
    headers: ActionDescribedbproxiesModel.POST_DescribeDBProxiesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about DB proxies.',
      operationId: 'POST_DescribeDBProxies',
    },
  })
