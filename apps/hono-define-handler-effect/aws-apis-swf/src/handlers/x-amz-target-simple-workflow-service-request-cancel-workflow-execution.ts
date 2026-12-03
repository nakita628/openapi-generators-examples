import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RequestCancelWorkflowExecution',
  postXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
