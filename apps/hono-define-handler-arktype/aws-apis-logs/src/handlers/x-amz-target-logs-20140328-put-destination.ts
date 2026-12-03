import { Hono } from 'hono'
import { postXAmzTargetLogs20140328PutDestinationHandler } from '../routes'

export const xAmzTargetLogs20140328PutDestinationHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.PutDestination',
  postXAmzTargetLogs20140328PutDestinationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
