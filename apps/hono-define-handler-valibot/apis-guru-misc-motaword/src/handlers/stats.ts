import { Hono } from 'hono'
import {
  getStatsHandler,
  getStatsCommissionsHandler,
  postStatsCommissionsHandler,
  getStatsPopularPairsHandler,
  getStatsProjectsHandler,
  getStatsStringsHandler,
} from '../routes'

export const statsHandler = new Hono()
  .get(
    '/stats',
    getStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/commissions',
    getStatsCommissionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stats/commissions',
    postStatsCommissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/popular-pairs',
    getStatsPopularPairsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/projects',
    getStatsProjectsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/strings',
    getStatsStringsHandler(async (c) => { throw new Error('Not implemented') }),
  )
