import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted',
  postXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
