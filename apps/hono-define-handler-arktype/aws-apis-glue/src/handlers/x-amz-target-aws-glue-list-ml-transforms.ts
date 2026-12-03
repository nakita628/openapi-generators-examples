import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListMLTransformsHandler } from '../routes'

export const xAmzTargetAwsGlueListMlTransformsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListMLTransforms',
  postXAmzTargetAWSGlueListMLTransformsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
