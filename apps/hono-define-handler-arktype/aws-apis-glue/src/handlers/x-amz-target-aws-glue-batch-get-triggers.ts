import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchGetTriggersHandler } from '../routes'

export const xAmzTargetAwsGlueBatchGetTriggersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetTriggers',
  postXAmzTargetAWSGlueBatchGetTriggersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
