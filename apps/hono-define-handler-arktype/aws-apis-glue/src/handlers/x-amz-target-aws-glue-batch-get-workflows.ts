import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchGetWorkflowsHandler } from '../routes'

export const xAmzTargetAwsGlueBatchGetWorkflowsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetWorkflows',
  postXAmzTargetAWSGlueBatchGetWorkflowsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
