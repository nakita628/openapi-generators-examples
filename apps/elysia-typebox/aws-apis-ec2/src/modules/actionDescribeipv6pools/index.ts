import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeipv6poolsModel } from './model'

export const actionDescribeipv6pools = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeIpv6Pools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeipv6poolsModel.GET_DescribeIpv6PoolsQuery,
    headers: ActionDescribeipv6poolsModel.GET_DescribeIpv6PoolsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes your IPv6 address pools.',
      operationId: 'GET_DescribeIpv6Pools',
    },
  })
  .post('/#Action=DescribeIpv6Pools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeipv6poolsModel.POST_DescribeIpv6PoolsQuery,
    headers: ActionDescribeipv6poolsModel.POST_DescribeIpv6PoolsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes your IPv6 address pools.',
      operationId: 'POST_DescribeIpv6Pools',
    },
  })
