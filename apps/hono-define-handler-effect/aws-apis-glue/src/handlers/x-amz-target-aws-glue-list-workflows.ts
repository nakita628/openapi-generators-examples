import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListWorkflowsHandler } from '../routes'

export const xAmzTargetAwsGlueListWorkflowsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListWorkflows',
  postXAmzTargetAWSGlueListWorkflowsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
