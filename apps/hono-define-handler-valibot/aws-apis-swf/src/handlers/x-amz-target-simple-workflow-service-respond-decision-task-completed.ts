import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RespondDecisionTaskCompleted',
  postXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
