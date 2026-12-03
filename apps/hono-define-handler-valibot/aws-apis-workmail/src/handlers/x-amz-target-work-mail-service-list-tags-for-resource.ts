import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetWorkMailServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListTagsForResource',
  postXAmzTargetWorkMailServiceListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
