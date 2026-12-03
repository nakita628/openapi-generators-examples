import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType',
  postXAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
