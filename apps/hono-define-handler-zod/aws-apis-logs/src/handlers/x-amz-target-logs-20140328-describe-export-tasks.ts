import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DescribeExportTasksHandler } from '../routes'

export const xAmzTargetLogs20140328DescribeExportTasksHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeExportTasks',
  postXAmzTargetLogs20140328DescribeExportTasksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
