import { Hono } from 'hono'
import { getActionCancelExportTaskHandler, postActionCancelExportTaskHandler } from '../routes'

export const actionCancelExportTaskHandler = new Hono()
  .get(
    '/#Action=CancelExportTask',
    getActionCancelExportTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelExportTask',
    postActionCancelExportTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
