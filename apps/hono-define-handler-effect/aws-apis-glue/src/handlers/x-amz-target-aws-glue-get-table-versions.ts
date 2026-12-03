import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetTableVersionsHandler } from '../routes'

export const xAmzTargetAwsGlueGetTableVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetTableVersions',
  postXAmzTargetAWSGlueGetTableVersionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
