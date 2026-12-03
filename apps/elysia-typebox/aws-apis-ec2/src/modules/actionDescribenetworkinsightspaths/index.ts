import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribenetworkinsightspathsModel } from './model'

export const actionDescribenetworkinsightspaths = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeNetworkInsightsPaths', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenetworkinsightspathsModel.GET_DescribeNetworkInsightsPathsQuery,
    headers: ActionDescribenetworkinsightspathsModel.GET_DescribeNetworkInsightsPathsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your paths.',
      operationId: 'GET_DescribeNetworkInsightsPaths',
    },
  })
  .post('/#Action=DescribeNetworkInsightsPaths', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenetworkinsightspathsModel.POST_DescribeNetworkInsightsPathsQuery,
    headers: ActionDescribenetworkinsightspathsModel.POST_DescribeNetworkInsightsPathsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your paths.',
      operationId: 'POST_DescribeNetworkInsightsPaths',
    },
  })
