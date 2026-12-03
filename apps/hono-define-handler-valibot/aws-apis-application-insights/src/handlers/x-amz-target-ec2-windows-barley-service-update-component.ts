import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceUpdateComponentHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceUpdateComponentHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent',
  postXAmzTargetEC2WindowsBarleyServiceUpdateComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
