import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetInspectorServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListTagsForResource',
  postXAmzTargetInspectorServiceListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
