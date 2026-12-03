import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateDevEndpointHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateDevEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateDevEndpoint',
  postXAmzTargetAWSGlueUpdateDevEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
