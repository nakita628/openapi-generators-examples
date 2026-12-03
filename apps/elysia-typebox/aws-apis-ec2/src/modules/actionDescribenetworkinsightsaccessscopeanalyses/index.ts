import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribenetworkinsightsaccessscopeanalysesModel } from './model'

export const actionDescribenetworkinsightsaccessscopeanalyses = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeNetworkInsightsAccessScopeAnalyses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribenetworkinsightsaccessscopeanalysesModel.GET_DescribeNetworkInsightsAccessScopeAnalysesQuery,
    headers:
      ActionDescribenetworkinsightsaccessscopeanalysesModel.GET_DescribeNetworkInsightsAccessScopeAnalysesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified Network Access Scope analyses.',
      operationId: 'GET_DescribeNetworkInsightsAccessScopeAnalyses',
    },
  })
  .post('/#Action=DescribeNetworkInsightsAccessScopeAnalyses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribenetworkinsightsaccessscopeanalysesModel.POST_DescribeNetworkInsightsAccessScopeAnalysesQuery,
    headers:
      ActionDescribenetworkinsightsaccessscopeanalysesModel.POST_DescribeNetworkInsightsAccessScopeAnalysesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified Network Access Scope analyses.',
      operationId: 'POST_DescribeNetworkInsightsAccessScopeAnalyses',
    },
  })
