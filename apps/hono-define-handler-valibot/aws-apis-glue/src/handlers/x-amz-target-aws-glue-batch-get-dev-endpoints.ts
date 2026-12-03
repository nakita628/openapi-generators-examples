import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchGetDevEndpointsHandler } from '../routes'

export const xAmzTargetAwsGlueBatchGetDevEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetDevEndpoints',
  postXAmzTargetAWSGlueBatchGetDevEndpointsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
