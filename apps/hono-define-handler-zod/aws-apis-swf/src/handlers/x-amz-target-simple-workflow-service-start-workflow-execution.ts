import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceStartWorkflowExecutionHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceStartWorkflowExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution',
  postXAmzTargetSimpleWorkflowServiceStartWorkflowExecutionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
