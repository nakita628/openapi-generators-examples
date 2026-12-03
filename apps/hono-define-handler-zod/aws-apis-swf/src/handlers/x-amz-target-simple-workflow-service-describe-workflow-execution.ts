import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowExecution',
  postXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
