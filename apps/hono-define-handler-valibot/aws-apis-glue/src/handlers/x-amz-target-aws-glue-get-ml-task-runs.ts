import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetMLTaskRunsHandler } from '../routes'

export const xAmzTargetAwsGlueGetMlTaskRunsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetMLTaskRuns',
  postXAmzTargetAWSGlueGetMLTaskRunsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
