import { Hono } from 'hono'
import {
  getReportsBatchMdrReportsHandler,
  postReportsBatchMdrReportsHandler,
  getReportsBatchMdrReportsIdHandler,
  deleteReportsBatchMdrReportsIdHandler,
  getReportsCdrUsageReportsSyncHandler,
  getReportsMdrUsageReportsHandler,
  postReportsMdrUsageReportsHandler,
  getReportsMdrUsageReportsSyncHandler,
  getReportsMdrUsageReportsIdHandler,
  deleteReportsMdrUsageReportsIdHandler,
  getReportsMdrsHandler,
  getReportsWdrsHandler,
} from '../routes'

export const reportsHandler = new Hono()
  .get(
    '/reports/batch_mdr_reports',
    getReportsBatchMdrReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports/batch_mdr_reports',
    postReportsBatchMdrReportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/batch_mdr_reports/:id',
    getReportsBatchMdrReportsIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reports/batch_mdr_reports/:id',
    deleteReportsBatchMdrReportsIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/cdr_usage_reports/sync',
    getReportsCdrUsageReportsSyncHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/mdr_usage_reports',
    getReportsMdrUsageReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports/mdr_usage_reports',
    postReportsMdrUsageReportsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/mdr_usage_reports/sync',
    getReportsMdrUsageReportsSyncHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/mdr_usage_reports/:id',
    getReportsMdrUsageReportsIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reports/mdr_usage_reports/:id',
    deleteReportsMdrUsageReportsIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/mdrs',
    getReportsMdrsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/wdrs',
    getReportsWdrsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
