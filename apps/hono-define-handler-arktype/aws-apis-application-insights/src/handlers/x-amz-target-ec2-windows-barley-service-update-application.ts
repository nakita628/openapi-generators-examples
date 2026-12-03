import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceUpdateApplicationHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceUpdateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication',
  postXAmzTargetEC2WindowsBarleyServiceUpdateApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
