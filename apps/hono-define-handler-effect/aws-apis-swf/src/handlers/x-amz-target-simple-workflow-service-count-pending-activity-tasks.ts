import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceCountPendingActivityTasksHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceCountPendingActivityTasksHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks',
  postXAmzTargetSimpleWorkflowServiceCountPendingActivityTasksHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
