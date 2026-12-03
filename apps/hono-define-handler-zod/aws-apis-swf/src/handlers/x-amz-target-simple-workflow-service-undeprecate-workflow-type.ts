import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.UndeprecateWorkflowType',
  postXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
