import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetDevEndpointsHandler } from '../routes'

export const xAmzTargetAwsGlueGetDevEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDevEndpoints',
  postXAmzTargetAWSGlueGetDevEndpointsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
