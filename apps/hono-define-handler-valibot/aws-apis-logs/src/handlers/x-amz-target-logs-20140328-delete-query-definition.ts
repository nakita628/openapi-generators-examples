import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DeleteQueryDefinitionHandler } from '../routes'

export const xAmzTargetLogs20140328DeleteQueryDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteQueryDefinition',
  postXAmzTargetLogs20140328DeleteQueryDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
