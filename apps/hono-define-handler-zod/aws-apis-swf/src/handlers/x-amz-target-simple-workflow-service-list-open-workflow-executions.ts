import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions',
  postXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
