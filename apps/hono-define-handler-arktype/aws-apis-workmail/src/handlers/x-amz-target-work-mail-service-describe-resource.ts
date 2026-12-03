import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDescribeResourceHandler } from '../routes'

export const xAmzTargetWorkMailServiceDescribeResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DescribeResource',
  postXAmzTargetWorkMailServiceDescribeResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
