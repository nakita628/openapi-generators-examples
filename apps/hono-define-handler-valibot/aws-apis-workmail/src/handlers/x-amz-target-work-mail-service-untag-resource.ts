import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceUntagResourceHandler } from '../routes'

export const xAmzTargetWorkMailServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UntagResource',
  postXAmzTargetWorkMailServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
