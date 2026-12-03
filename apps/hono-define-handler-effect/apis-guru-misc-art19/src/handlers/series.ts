import { Hono } from 'hono'
import { getSeriesHandler, getSeriesIdHandler } from '../routes'

export const seriesHandler = new Hono()
  .get(
    '/series',
    getSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id',
    getSeriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
