import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceUndeprecateDomainHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceUndeprecateDomainHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.UndeprecateDomain',
  postXAmzTargetSimpleWorkflowServiceUndeprecateDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
