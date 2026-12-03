import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteResourceHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteResource',
  postXAmzTargetWorkMailServiceDeleteResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
