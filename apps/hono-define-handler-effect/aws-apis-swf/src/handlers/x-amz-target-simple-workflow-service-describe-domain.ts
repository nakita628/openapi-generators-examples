import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceDescribeDomainHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceDescribeDomainHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.DescribeDomain',
  postXAmzTargetSimpleWorkflowServiceDescribeDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
