import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceRegisterDomainHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceRegisterDomainHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RegisterDomain',
  postXAmzTargetSimpleWorkflowServiceRegisterDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
