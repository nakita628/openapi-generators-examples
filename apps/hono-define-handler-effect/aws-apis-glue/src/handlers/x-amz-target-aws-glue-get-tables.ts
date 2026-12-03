import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetTablesHandler } from '../routes'

export const xAmzTargetAwsGlueGetTablesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetTables',
  postXAmzTargetAWSGlueGetTablesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
