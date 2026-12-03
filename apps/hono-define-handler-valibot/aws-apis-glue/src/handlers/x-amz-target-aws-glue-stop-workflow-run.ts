import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStopWorkflowRunHandler } from '../routes'

export const xAmzTargetAwsGlueStopWorkflowRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StopWorkflowRun',
  postXAmzTargetAWSGlueStopWorkflowRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
