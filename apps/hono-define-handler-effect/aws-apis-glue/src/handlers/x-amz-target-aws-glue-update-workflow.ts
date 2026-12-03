import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateWorkflowHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateWorkflowHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateWorkflow',
  postXAmzTargetAWSGlueUpdateWorkflowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
