import { Hono } from 'hono'
import { getPlayStatTypesHandler, getPlayStatsHandler, getPlayTypesHandler } from '../routes'

export const playHandler = new Hono()
  .get(
    '/play/stat/types',
    getPlayStatTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/play/stats',
    getPlayStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/play/types',
    getPlayTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
