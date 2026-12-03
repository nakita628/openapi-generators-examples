import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetMappingHandler } from '../routes'

export const xAmzTargetAwsGlueGetMappingHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetMapping',
  postXAmzTargetAWSGlueGetMappingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
