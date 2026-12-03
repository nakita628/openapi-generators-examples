import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateDevEndpointHandler } from '../routes'

export const xAmzTargetAwsGlueCreateDevEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateDevEndpoint',
  postXAmzTargetAWSGlueCreateDevEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
