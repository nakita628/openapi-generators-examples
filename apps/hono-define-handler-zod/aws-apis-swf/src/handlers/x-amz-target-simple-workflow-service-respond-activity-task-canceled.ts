import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCanceled',
  postXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
