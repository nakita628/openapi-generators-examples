import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceCreateComponentHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceCreateComponentHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.CreateComponent',
  postXAmzTargetEC2WindowsBarleyServiceCreateComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
