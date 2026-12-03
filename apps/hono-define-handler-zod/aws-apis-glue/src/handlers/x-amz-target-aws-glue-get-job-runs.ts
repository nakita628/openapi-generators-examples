import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetJobRunsHandler } from '../routes'

export const xAmzTargetAwsGlueGetJobRunsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetJobRuns',
  postXAmzTargetAWSGlueGetJobRunsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
