import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribepublicipv4poolsModel } from './model'

export const actionDescribepublicipv4pools = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribePublicIpv4Pools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribepublicipv4poolsModel.GET_DescribePublicIpv4PoolsQuery,
    headers: ActionDescribepublicipv4poolsModel.GET_DescribePublicIpv4PoolsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified IPv4 address pools.',
      operationId: 'GET_DescribePublicIpv4Pools',
    },
  })
  .post('/#Action=DescribePublicIpv4Pools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribepublicipv4poolsModel.POST_DescribePublicIpv4PoolsQuery,
    headers: ActionDescribepublicipv4poolsModel.POST_DescribePublicIpv4PoolsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified IPv4 address pools.',
      operationId: 'POST_DescribePublicIpv4Pools',
    },
  })
