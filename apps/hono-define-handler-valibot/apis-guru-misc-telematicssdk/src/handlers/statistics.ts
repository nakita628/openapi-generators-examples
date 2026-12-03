import { Hono } from 'hono'
import {
  getStatisticsV1ScoringsConsolidatedHandler,
  getStatisticsV1ScoringsConsolidatedDailyHandler,
  getStatisticsV1ScoringsIndividualIndexHandler,
  getStatisticsV1ScoringsIndividualDailyHandler,
  getStatisticsV1StatisticsConsolidatedHandler,
  getStatisticsV1StatisticsConsolidatedDailyHandler,
  getStatisticsV1StatisticsIndividualIndexHandler,
  getStatisticsV1StatisticsIndividualDailyIndexHandler,
} from '../routes'

export const statisticsHandler = new Hono()
  .get(
    '/statistics/v1/Scorings/consolidated',
    getStatisticsV1ScoringsConsolidatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/statistics/v1/Scorings/consolidated/daily',
    getStatisticsV1ScoringsConsolidatedDailyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/statistics/v1/Scorings/individual/',
    getStatisticsV1ScoringsIndividualIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/statistics/v1/Scorings/individual/daily',
    getStatisticsV1ScoringsIndividualDailyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/statistics/v1/Statistics/consolidated',
    getStatisticsV1StatisticsConsolidatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/statistics/v1/Statistics/consolidated/daily',
    getStatisticsV1StatisticsConsolidatedDailyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/statistics/v1/Statistics/individual/',
    getStatisticsV1StatisticsIndividualIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/statistics/v1/Statistics/individual/daily/',
    getStatisticsV1StatisticsIndividualDailyIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
