import { Hono } from 'hono'
import { getReportsReportIdFilesFileIdHandler } from '../routes'

export const reportsHandler = new Hono().get(
  '/reports/:reportId/files/:fileId',
  getReportsReportIdFilesFileIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
