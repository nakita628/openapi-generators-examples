import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceDeprecateDomainHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceDeprecateDomainHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.DeprecateDomain',
  postXAmzTargetSimpleWorkflowServiceDeprecateDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
