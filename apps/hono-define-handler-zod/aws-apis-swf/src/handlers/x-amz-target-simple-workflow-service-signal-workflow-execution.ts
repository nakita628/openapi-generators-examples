import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.SignalWorkflowExecution',
  postXAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
