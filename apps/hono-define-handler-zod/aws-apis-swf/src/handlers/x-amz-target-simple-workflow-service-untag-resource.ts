import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceUntagResourceHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.UntagResource',
  postXAmzTargetSimpleWorkflowServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
