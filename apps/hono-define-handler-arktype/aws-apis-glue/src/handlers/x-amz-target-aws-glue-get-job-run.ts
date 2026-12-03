import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetJobRunHandler } from '../routes'

export const xAmzTargetAwsGlueGetJobRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetJobRun',
  postXAmzTargetAWSGlueGetJobRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
