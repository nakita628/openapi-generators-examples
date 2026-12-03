import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceDescribeApplicationHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceDescribeApplicationHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication',
  postXAmzTargetEC2WindowsBarleyServiceDescribeApplicationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
