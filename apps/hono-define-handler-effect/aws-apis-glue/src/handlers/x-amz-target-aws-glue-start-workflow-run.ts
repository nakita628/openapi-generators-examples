import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStartWorkflowRunHandler } from '../routes'

export const xAmzTargetAwsGlueStartWorkflowRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartWorkflowRun',
  postXAmzTargetAWSGlueStartWorkflowRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
