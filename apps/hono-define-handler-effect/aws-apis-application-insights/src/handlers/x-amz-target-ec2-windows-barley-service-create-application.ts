import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceCreateApplicationHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceCreateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.CreateApplication',
  postXAmzTargetEC2WindowsBarleyServiceCreateApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
