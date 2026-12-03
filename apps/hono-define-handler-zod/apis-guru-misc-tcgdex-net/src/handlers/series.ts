import { Hono } from 'hono'
import { getSeriesHandler, getSeriesSerieHandler } from '../routes'

export const seriesHandler = new Hono()
  .get(
    '/series',
    getSeriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:serie',
    getSeriesSerieHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
