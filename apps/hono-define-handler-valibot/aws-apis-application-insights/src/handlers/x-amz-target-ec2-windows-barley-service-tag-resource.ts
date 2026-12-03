import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceTagResourceHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.TagResource',
  postXAmzTargetEC2WindowsBarleyServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
