import { Hono } from 'hono'
import {
  getShuttleReportsHandler,
  postShuttleReportsHandler,
  getShuttleReportsShuttleReportIdHandler,
} from '../routes'

export const shuttleReportsHandler = new Hono()
  .get(
    '/shuttle_reports',
    getShuttleReportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shuttle_reports',
    postShuttleReportsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shuttle_reports/:shuttle_report_id',
    getShuttleReportsShuttleReportIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
