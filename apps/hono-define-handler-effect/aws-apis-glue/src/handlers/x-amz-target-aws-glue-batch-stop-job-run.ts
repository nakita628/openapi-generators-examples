import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchStopJobRunHandler } from '../routes'

export const xAmzTargetAwsGlueBatchStopJobRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchStopJobRun',
  postXAmzTargetAWSGlueBatchStopJobRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
