import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeipamscopesModel } from './model'

export const actionDescribeipamscopes = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeIpamScopes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeipamscopesModel.GET_DescribeIpamScopesQuery,
    headers: ActionDescribeipamscopesModel.GET_DescribeIpamScopesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Get information about your IPAM scopes.',
      operationId: 'GET_DescribeIpamScopes',
    },
  })
  .post('/#Action=DescribeIpamScopes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeipamscopesModel.POST_DescribeIpamScopesQuery,
    headers: ActionDescribeipamscopesModel.POST_DescribeIpamScopesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Get information about your IPAM scopes.',
      operationId: 'POST_DescribeIpamScopes',
    },
  })
