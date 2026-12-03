import { Hono } from 'hono'
import {
  getReportsHandler,
  getReportsSavedHandler,
  getReportsSavedReportIdHandler,
} from '../routes'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    getReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/saved',
    getReportsSavedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/:savedReportId',
    getReportsSavedReportIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
