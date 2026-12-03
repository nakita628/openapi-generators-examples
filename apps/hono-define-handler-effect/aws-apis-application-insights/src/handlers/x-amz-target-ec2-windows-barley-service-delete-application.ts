import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceDeleteApplicationHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceDeleteApplicationHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication',
  postXAmzTargetEC2WindowsBarleyServiceDeleteApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
