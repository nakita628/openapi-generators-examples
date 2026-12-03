import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskFailed',
  postXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
