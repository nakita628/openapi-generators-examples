import { Hono } from 'hono'
import { getChartHandler, postChartHandler } from '../routes'

export const chartHandler = new Hono()
  .get(
    '/chart',
    getChartHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chart',
    postChartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
