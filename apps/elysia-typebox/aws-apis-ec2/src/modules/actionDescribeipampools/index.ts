import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeipampoolsModel } from './model'

export const actionDescribeipampools = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeIpamPools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeipampoolsModel.GET_DescribeIpamPoolsQuery,
    headers: ActionDescribeipampoolsModel.GET_DescribeIpamPoolsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Get information about your IPAM pools.',
      operationId: 'GET_DescribeIpamPools',
    },
  })
  .post('/#Action=DescribeIpamPools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeipampoolsModel.POST_DescribeIpamPoolsQuery,
    headers: ActionDescribeipampoolsModel.POST_DescribeIpamPoolsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Get information about your IPAM pools.',
      operationId: 'POST_DescribeIpamPools',
    },
  })
