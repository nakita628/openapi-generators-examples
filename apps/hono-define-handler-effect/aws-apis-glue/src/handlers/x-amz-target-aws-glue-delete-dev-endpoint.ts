import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteDevEndpointHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteDevEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteDevEndpoint',
  postXAmzTargetAWSGlueDeleteDevEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
