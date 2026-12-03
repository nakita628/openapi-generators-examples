import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribenetworkinsightsanalysesModel } from './model'

export const actionDescribenetworkinsightsanalyses = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeNetworkInsightsAnalyses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenetworkinsightsanalysesModel.GET_DescribeNetworkInsightsAnalysesQuery,
    headers: ActionDescribenetworkinsightsanalysesModel.GET_DescribeNetworkInsightsAnalysesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your network insights analyses.',
      operationId: 'GET_DescribeNetworkInsightsAnalyses',
    },
  })
  .post('/#Action=DescribeNetworkInsightsAnalyses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenetworkinsightsanalysesModel.POST_DescribeNetworkInsightsAnalysesQuery,
    headers: ActionDescribenetworkinsightsanalysesModel.POST_DescribeNetworkInsightsAnalysesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your network insights analyses.',
      operationId: 'POST_DescribeNetworkInsightsAnalyses',
    },
  })
