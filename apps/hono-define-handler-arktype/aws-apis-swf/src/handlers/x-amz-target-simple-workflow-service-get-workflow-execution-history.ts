import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory',
  postXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
