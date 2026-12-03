import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetRegistryHandler } from '../routes'

export const xAmzTargetAwsGlueGetRegistryHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetRegistry',
  postXAmzTargetAWSGlueGetRegistryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
