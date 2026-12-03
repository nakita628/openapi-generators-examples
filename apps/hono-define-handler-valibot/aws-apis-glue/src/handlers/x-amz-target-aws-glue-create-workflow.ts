import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateWorkflowHandler } from '../routes'

export const xAmzTargetAwsGlueCreateWorkflowHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateWorkflow',
  postXAmzTargetAWSGlueCreateWorkflowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
