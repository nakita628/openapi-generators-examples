import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceUpdateResourceHandler } from '../routes'

export const xAmzTargetWorkMailServiceUpdateResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateResource',
  postXAmzTargetWorkMailServiceUpdateResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
