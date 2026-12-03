import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceDescribeComponentHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceDescribeComponentHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent',
  postXAmzTargetEC2WindowsBarleyServiceDescribeComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
