import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetWorkflowRunPropertiesHandler } from '../routes'

export const xAmzTargetAwsGlueGetWorkflowRunPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetWorkflowRunProperties',
  postXAmzTargetAWSGlueGetWorkflowRunPropertiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
