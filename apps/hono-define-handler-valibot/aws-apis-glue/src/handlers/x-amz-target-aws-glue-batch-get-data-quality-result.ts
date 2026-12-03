import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchGetDataQualityResultHandler } from '../routes'

export const xAmzTargetAwsGlueBatchGetDataQualityResultHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetDataQualityResult',
  postXAmzTargetAWSGlueBatchGetDataQualityResultHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
