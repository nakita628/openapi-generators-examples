import { Hono } from 'hono'
import {
  getV2ReportsHandler,
  postV2ReportsHandler,
  getV2ReportsRecordsHandler,
  getV2ReportsReportIdHandler,
  deleteV2ReportsReportIdHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/reports',
    getV2ReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/reports',
    postV2ReportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/reports/records',
    getV2ReportsRecordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/reports/:report_id',
    getV2ReportsReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/reports/:report_id',
    deleteV2ReportsReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
