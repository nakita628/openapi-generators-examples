import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.CountPendingDecisionTasks',
  postXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
