import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceTagResourceHandler } from '../routes'

export const xAmzTargetWorkMailServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.TagResource',
  postXAmzTargetWorkMailServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
