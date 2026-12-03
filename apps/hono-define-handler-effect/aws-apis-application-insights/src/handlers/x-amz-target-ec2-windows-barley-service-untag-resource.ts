import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceUntagResourceHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.UntagResource',
  postXAmzTargetEC2WindowsBarleyServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
