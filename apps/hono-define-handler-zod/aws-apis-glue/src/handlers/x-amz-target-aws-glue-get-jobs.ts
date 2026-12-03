import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetJobsHandler } from '../routes'

export const xAmzTargetAwsGlueGetJobsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetJobs',
  postXAmzTargetAWSGlueGetJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
