import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchGetCustomEntityTypesHandler } from '../routes'

export const xAmzTargetAwsGlueBatchGetCustomEntityTypesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes',
  postXAmzTargetAWSGlueBatchGetCustomEntityTypesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
