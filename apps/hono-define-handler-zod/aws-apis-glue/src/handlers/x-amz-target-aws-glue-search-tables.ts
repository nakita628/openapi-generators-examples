import { Hono } from 'hono'
import { postXAmzTargetAWSGlueSearchTablesHandler } from '../routes'

export const xAmzTargetAwsGlueSearchTablesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.SearchTables',
  postXAmzTargetAWSGlueSearchTablesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
