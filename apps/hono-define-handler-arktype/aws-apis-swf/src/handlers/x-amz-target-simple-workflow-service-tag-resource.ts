import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceTagResourceHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.TagResource',
  postXAmzTargetSimpleWorkflowServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
