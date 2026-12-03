import { Hono } from 'hono'
import { postXAmzTargetLogs20140328StartQueryHandler } from '../routes'

export const xAmzTargetLogs20140328StartQueryHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.StartQuery',
  postXAmzTargetLogs20140328StartQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
