import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions',
  postXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
