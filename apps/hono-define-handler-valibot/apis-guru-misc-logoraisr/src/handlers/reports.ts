import { Hono } from 'hono'
import {
  getReportsIndexHandler,
  postReportsIndexHandler,
  getReportsReportNumberIndexHandler,
} from '../routes'

export const reportsHandler = new Hono()
  .get(
    '/reports/',
    getReportsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports/',
    postReportsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/:report_number/',
    getReportsReportNumberIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
