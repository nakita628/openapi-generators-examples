import { Hono } from 'hono'
import {
  postCrmExports202609ExportAsyncHandler,
  getCrmExports202609ExportAsyncTasksTaskIdStatusHandler,
  getCrmExports202609ExportExportIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .post(
    '/crm/exports/2026-09/export/async',
    postCrmExports202609ExportAsyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/exports/2026-09/export/async/tasks/:taskId/status',
    getCrmExports202609ExportAsyncTasksTaskIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/exports/2026-09/export/:exportId',
    getCrmExports202609ExportExportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
