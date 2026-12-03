import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteWorkflowHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteWorkflowHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteWorkflow',
  postXAmzTargetAWSGlueDeleteWorkflowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
