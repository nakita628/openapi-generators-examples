import { Hono } from 'hono'
import { getSeriesHandler, getSeriesSearchHandler, postSeriesSearchHandler } from '../routes'

export const seriesHandler = new Hono()
  .get(
    '/series',
    getSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/search',
    getSeriesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/series/search',
    postSeriesSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
