import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetDevEndpointHandler } from '../routes'

export const xAmzTargetAwsGlueGetDevEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDevEndpoint',
  postXAmzTargetAWSGlueGetDevEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
