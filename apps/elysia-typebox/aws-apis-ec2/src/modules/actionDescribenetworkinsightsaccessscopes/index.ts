import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribenetworkinsightsaccessscopesModel } from './model'

export const actionDescribenetworkinsightsaccessscopes = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeNetworkInsightsAccessScopes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribenetworkinsightsaccessscopesModel.GET_DescribeNetworkInsightsAccessScopesQuery,
    headers:
      ActionDescribenetworkinsightsaccessscopesModel.GET_DescribeNetworkInsightsAccessScopesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified Network Access Scopes.',
      operationId: 'GET_DescribeNetworkInsightsAccessScopes',
    },
  })
  .post('/#Action=DescribeNetworkInsightsAccessScopes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribenetworkinsightsaccessscopesModel.POST_DescribeNetworkInsightsAccessScopesQuery,
    headers:
      ActionDescribenetworkinsightsaccessscopesModel.POST_DescribeNetworkInsightsAccessScopesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified Network Access Scopes.',
      operationId: 'POST_DescribeNetworkInsightsAccessScopes',
    },
  })
