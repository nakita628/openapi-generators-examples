import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceDescribeLogPatternHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceDescribeLogPatternHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern',
  postXAmzTargetEC2WindowsBarleyServiceDescribeLogPatternHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
