import { Hono } from 'hono'
import { postXAmzTargetLogs20140328GetQueryResultsHandler } from '../routes'

export const xAmzTargetLogs20140328GetQueryResultsHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.GetQueryResults',
  postXAmzTargetLogs20140328GetQueryResultsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
