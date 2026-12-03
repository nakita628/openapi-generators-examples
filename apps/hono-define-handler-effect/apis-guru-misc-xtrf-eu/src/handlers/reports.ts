import { Hono } from 'hono'
import {
  postReportsExportXmlHandler,
  postReportsImportXmlHandler,
  deleteReportsReportIdHandler,
  postReportsReportIdDuplicateHandler,
  putReportsReportIdPreferredHandler,
  getReportsReportIdResultCsvHandler,
  getReportsReportIdResultPrinterFriendlyHandler,
} from '../routes'

export const reportsHandler = new Hono()
  .post(
    '/reports/export/xml',
    postReportsExportXmlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports/import/xml',
    postReportsImportXmlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reports/:reportId',
    deleteReportsReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports/:reportId/duplicate',
    postReportsReportIdDuplicateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/reports/:reportId/preferred',
    putReportsReportIdPreferredHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/:reportId/result/csv',
    getReportsReportIdResultCsvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/:reportId/result/printerFriendly',
    getReportsReportIdResultPrinterFriendlyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
