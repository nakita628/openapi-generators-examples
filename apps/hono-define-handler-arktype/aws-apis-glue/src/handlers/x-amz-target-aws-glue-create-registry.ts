import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateRegistryHandler } from '../routes'

export const xAmzTargetAwsGlueCreateRegistryHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateRegistry',
  postXAmzTargetAWSGlueCreateRegistryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
