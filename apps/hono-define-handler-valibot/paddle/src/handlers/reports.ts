import { Hono } from 'hono'
import {
  getReportsHandler,
  postReportsHandler,
  getReportsReportIdHandler,
  getReportsReportIdDownloadUrlHandler,
} from '../routes'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    getReportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports',
    postReportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/:report_id',
    getReportsReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/:report_id/download-url',
    getReportsReportIdDownloadUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
