import { Hono } from 'hono'
import { getSeriesHandler, postSeriesHandler } from '../routes'

export const seriesHandler = new Hono()
  .get(
    '/series',
    getSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/series',
    postSeriesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
