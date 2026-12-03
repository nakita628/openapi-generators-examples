import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServicePollForActivityTaskHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServicePollForActivityTaskHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.PollForActivityTask',
  postXAmzTargetSimpleWorkflowServicePollForActivityTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
