import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceCreateResourceHandler } from '../routes'

export const xAmzTargetWorkMailServiceCreateResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateResource',
  postXAmzTargetWorkMailServiceCreateResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
