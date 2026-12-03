import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteRegistryHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteRegistryHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteRegistry',
  postXAmzTargetAWSGlueDeleteRegistryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
