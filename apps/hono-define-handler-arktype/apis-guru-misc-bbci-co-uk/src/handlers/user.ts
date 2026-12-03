import { Hono } from 'hono'
import {
  getUserPurchasesHandler,
  getUserRecommendationsHandler,
  getUserWatchingHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user/purchases',
    getUserPurchasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/recommendations',
    getUserRecommendationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/watching',
    getUserWatchingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
