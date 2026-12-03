import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceRegisterActivityTypeHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceRegisterActivityTypeHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RegisterActivityType',
  postXAmzTargetSimpleWorkflowServiceRegisterActivityTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
