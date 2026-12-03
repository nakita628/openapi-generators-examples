import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetWorkflowHandler } from '../routes'

export const xAmzTargetAwsGlueGetWorkflowHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetWorkflow',
  postXAmzTargetAWSGlueGetWorkflowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
