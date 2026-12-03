import { Hono } from 'hono'
import { getVisitorsHandler, putVisitorsHandler, postVisitorsConvertHandler } from '../routes'

export const visitorsHandler = new Hono()
  .get(
    '/visitors',
    getVisitorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/visitors',
    putVisitorsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/visitors/convert',
    postVisitorsConvertHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
