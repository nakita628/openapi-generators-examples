import { Hono } from 'hono'
import {
  getActionCreateInstanceExportTaskHandler,
  postActionCreateInstanceExportTaskHandler,
} from '../routes'

export const actionCreateInstanceExportTaskHandler = new Hono()
  .get(
    '/#Action=CreateInstanceExportTask',
    getActionCreateInstanceExportTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateInstanceExportTask',
    postActionCreateInstanceExportTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
