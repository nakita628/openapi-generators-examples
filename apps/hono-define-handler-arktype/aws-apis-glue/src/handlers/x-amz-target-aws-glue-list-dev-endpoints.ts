import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListDevEndpointsHandler } from '../routes'

export const xAmzTargetAwsGlueListDevEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListDevEndpoints',
  postXAmzTargetAWSGlueListDevEndpointsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
