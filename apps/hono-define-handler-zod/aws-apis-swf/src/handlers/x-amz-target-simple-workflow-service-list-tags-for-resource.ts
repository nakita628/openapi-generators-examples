import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.ListTagsForResource',
  postXAmzTargetSimpleWorkflowServiceListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
