import { Hono } from 'hono'
import { postXAmzTargetLogs20140328CancelExportTaskHandler } from '../routes'

export const xAmzTargetLogs20140328CancelExportTaskHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.CancelExportTask',
  postXAmzTargetLogs20140328CancelExportTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
