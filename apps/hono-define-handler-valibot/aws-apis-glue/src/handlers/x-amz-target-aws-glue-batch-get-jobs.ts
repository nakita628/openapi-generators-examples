import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchGetJobsHandler } from '../routes'

export const xAmzTargetAwsGlueBatchGetJobsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetJobs',
  postXAmzTargetAWSGlueBatchGetJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
