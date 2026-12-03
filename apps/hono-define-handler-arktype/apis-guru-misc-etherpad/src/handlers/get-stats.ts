import { Hono } from 'hono'
import { getGetStatsHandler, postGetStatsHandler } from '../routes'

export const getStatsHandler = new Hono()
  .get(
    '/getStats',
    getGetStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getStats',
    postGetStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
