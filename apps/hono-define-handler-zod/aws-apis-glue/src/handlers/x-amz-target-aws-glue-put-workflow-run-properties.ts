import { Hono } from 'hono'
import { postXAmzTargetAWSGluePutWorkflowRunPropertiesHandler } from '../routes'

export const xAmzTargetAwsGluePutWorkflowRunPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.PutWorkflowRunProperties',
  postXAmzTargetAWSGluePutWorkflowRunPropertiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
