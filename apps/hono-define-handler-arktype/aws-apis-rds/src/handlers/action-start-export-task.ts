import { Hono } from 'hono'
import { getActionStartExportTaskHandler, postActionStartExportTaskHandler } from '../routes'

export const actionStartExportTaskHandler = new Hono()
  .get(
    '/#Action=StartExportTask',
    getActionStartExportTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StartExportTask',
    postActionStartExportTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
