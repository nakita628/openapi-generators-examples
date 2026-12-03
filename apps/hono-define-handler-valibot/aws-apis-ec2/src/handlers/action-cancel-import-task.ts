import { Hono } from 'hono'
import { getActionCancelImportTaskHandler, postActionCancelImportTaskHandler } from '../routes'

export const actionCancelImportTaskHandler = new Hono()
  .get(
    '/#Action=CancelImportTask',
    getActionCancelImportTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelImportTask',
    postActionCancelImportTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
