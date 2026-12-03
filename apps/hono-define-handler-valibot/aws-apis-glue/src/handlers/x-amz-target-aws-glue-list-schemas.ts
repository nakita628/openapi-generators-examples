import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListSchemasHandler } from '../routes'

export const xAmzTargetAwsGlueListSchemasHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListSchemas',
  postXAmzTargetAWSGlueListSchemasHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
