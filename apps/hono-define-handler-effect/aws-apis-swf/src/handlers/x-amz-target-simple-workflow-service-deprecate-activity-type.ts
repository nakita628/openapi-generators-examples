import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceDeprecateActivityTypeHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceDeprecateActivityTypeHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.DeprecateActivityType',
  postXAmzTargetSimpleWorkflowServiceDeprecateActivityTypeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
