import { Hono } from 'hono'
import { postXAmzTargetLogs20140328PutQueryDefinitionHandler } from '../routes'

export const xAmzTargetLogs20140328PutQueryDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.PutQueryDefinition',
  postXAmzTargetLogs20140328PutQueryDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
