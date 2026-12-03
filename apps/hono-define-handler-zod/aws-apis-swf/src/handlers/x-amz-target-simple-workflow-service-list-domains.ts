import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceListDomainsHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceListDomainsHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.ListDomains',
  postXAmzTargetSimpleWorkflowServiceListDomainsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
