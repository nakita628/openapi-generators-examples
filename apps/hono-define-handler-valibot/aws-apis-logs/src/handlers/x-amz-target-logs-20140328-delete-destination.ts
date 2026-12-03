import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DeleteDestinationHandler } from '../routes'

export const xAmzTargetLogs20140328DeleteDestinationHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteDestination',
  postXAmzTargetLogs20140328DeleteDestinationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
