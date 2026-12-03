import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.CountClosedWorkflowExecutions',
  postXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
