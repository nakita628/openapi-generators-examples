import { Hono } from 'hono'
import { getCrsreportHandler, getCrsreportReportNumberHandler } from '../routes'

export const crsreportHandler = new Hono()
  .get(
    '/crsreport',
    getCrsreportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crsreport/:reportNumber',
    getCrsreportReportNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
