import { Elysia, t } from 'elysia'
import { DataModel } from './model'

export const data = new Elysia()
  .get('/data/insights', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DataModel.FetchAvailableInsightsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Insights API'],
      summary: 'Fetch Available Insights',
      description:
        'List all insights that the user has access to. This includes population, household income, crime statistics, walking traffic, vehicle traffic counts, employment, and much more,',
      operationId: 'FetchAvailableInsights',
    },
  })
  .get('/data/insights/:insight_id:', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DataModel.FetchInsightQueryParametersParams,
    headers: DataModel.FetchInsightQueryParametersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Insights API'],
      summary: 'Fetch Insight Query Parameters',
      description:
        'Fetch request/response structure metadata for a given Insight. This provides you the periods of data available as well as any other parameters you may want to query the Insight by. Example Insights include population and market data such as: age, daytime population, avg. home value, crime indexes, foot traffic, employment, income, occupation, etc.  For the full-list see the developer documentation.',
      operationId: 'FetchInsightQueryParameters',
    },
  })
  .get('/data/insights/:insight_id:/query', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DataModel.QueryInsightatLocationParams,
    query: DataModel.QueryInsightatLocationQuery,
    headers: DataModel.QueryInsightatLocationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Insights API'],
      summary: 'Query Insight at Location',
      description:
        'Execute a query for a given insight and location(s). Some Insights may require you to provide required options. ie., when querying `occupation` for White-Collar Workers, you can filter by opt=`{"data":{"category":[2469]}}`\n\nFor examples of `locations`, please see [Location API Documentation](https://idealspot.gitlab.io/developer-docs/#location)',
      operationId: 'QueryInsightatLocation',
    },
  })
