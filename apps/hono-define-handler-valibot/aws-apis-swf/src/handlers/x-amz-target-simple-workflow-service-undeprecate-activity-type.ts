import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.UndeprecateActivityType',
  postXAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
