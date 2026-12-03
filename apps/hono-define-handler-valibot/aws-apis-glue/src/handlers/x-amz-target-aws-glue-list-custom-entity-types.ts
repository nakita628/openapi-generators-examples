import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListCustomEntityTypesHandler } from '../routes'

export const xAmzTargetAwsGlueListCustomEntityTypesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListCustomEntityTypes',
  postXAmzTargetAWSGlueListCustomEntityTypesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
