import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetWorkflowRunHandler } from '../routes'

export const xAmzTargetAwsGlueGetWorkflowRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetWorkflowRun',
  postXAmzTargetAWSGlueGetWorkflowRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
