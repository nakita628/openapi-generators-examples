import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.DeprecateWorkflowType',
  postXAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
