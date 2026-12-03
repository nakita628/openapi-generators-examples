import { Elysia } from 'elysia'
import {
  AdvancedStatsClicksSchema,
  AdvancedStatsClicksOpensSchema,
  AdvancedStatsOpensSchema,
  StatsAdvancedGlobalStatsSchema,
} from '../../components/schemas'
import { StatsModel } from './model'

export const stats = new Elysia()
  .model({
    AdvancedStatsClicks: AdvancedStatsClicksSchema,
    AdvancedStatsClicksOpens: AdvancedStatsClicksOpensSchema,
    AdvancedStatsOpens: AdvancedStatsOpensSchema,
    StatsAdvancedGlobalStats: StatsAdvancedGlobalStatsSchema,
  })
  .get('/stats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: StatsModel.GET_statsQuery,
    headers: StatsModel.GET_statsHeaders,
    response: { 200: StatsModel.GET_statsResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'Retrieve global email statistics',
      description:
        '**This endpoint allows you to retrieve all of your global email statistics between a given date range.**\n\nParent accounts will see aggregated stats for their account and all subuser accounts. Subuser accounts will only see their own stats.',
      operationId: 'GET_stats',
      security: [{ Authorization: [] }],
    },
  })
