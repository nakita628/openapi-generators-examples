import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceDeleteComponentHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceDeleteComponentHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent',
  postXAmzTargetEC2WindowsBarleyServiceDeleteComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
