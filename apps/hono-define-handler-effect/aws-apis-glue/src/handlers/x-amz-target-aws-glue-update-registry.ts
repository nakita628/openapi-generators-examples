import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateRegistryHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateRegistryHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateRegistry',
  postXAmzTargetAWSGlueUpdateRegistryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
