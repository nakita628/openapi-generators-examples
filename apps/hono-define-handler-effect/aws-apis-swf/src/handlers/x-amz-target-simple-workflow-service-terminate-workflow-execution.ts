import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.TerminateWorkflowExecution',
  postXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
