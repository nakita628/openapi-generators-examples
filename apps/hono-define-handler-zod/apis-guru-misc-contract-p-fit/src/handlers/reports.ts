import { Hono } from 'hono'
import {
  getReportsHandler,
  postReportsHandler,
  postReportsGenerateHandler,
  getReportsReportIdHandler,
  deleteReportsReportIdHandler,
  patchReportsReportIdHandler,
  postReportsReportIdGenerateHandler,
} from '../routes'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    getReportsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports',
    postReportsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports/generate',
    postReportsGenerateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/:report_id',
    getReportsReportIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reports/:report_id',
    deleteReportsReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/reports/:report_id',
    patchReportsReportIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports/:report_id/generate',
    postReportsReportIdGenerateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
