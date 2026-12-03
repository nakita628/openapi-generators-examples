import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.CountOpenWorkflowExecutions',
  postXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
