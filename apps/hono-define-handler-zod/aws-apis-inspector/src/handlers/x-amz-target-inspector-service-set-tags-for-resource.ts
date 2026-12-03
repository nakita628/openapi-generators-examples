import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceSetTagsForResourceHandler } from '../routes'

export const xAmzTargetInspectorServiceSetTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.SetTagsForResource',
  postXAmzTargetInspectorServiceSetTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
