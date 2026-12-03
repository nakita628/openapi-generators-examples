import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServicePollForDecisionTaskHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServicePollForDecisionTaskHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.PollForDecisionTask',
  postXAmzTargetSimpleWorkflowServicePollForDecisionTaskHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
