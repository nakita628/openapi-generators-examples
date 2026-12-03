import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDescribeGroupHandler } from '../routes'

export const xAmzTargetWorkMailServiceDescribeGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DescribeGroup',
  postXAmzTargetWorkMailServiceDescribeGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
