import { Elysia } from 'elysia'
import { StatsModel } from './model'

export const stats = new Elysia()
  .get('/stats/app', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatsModel.GetAppStatsQuery,
    response: { 200: StatsModel.GetAppStatsResponse200 },
    detail: { tags: ['Health'], summary: 'Get-App-Stats', operationId: 'GetAppStats' },
  })
  .get('/stats/db', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatsModel.GetDbStatsQuery,
    response: { 200: StatsModel.GetDbStatsResponse200 },
    detail: { tags: ['Health'], summary: 'Get-DB-Stats', operationId: 'GetDbStats' },
  })
