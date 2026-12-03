import { Hono } from 'hono'
import { postXAmzTargetLogs20140328CreateExportTaskHandler } from '../routes'

export const xAmzTargetLogs20140328CreateExportTaskHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.CreateExportTask',
  postXAmzTargetLogs20140328CreateExportTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
