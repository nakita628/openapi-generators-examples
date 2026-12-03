import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetWorkflowRunsHandler } from '../routes'

export const xAmzTargetAwsGlueGetWorkflowRunsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetWorkflowRuns',
  postXAmzTargetAWSGlueGetWorkflowRunsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
