import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetClassifiersHandler } from '../routes'

export const xAmzTargetAwsGlueGetClassifiersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetClassifiers',
  postXAmzTargetAWSGlueGetClassifiersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
