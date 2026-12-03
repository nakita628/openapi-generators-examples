import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDescribeUserHandler } from '../routes'

export const xAmzTargetWorkMailServiceDescribeUserHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DescribeUser',
  postXAmzTargetWorkMailServiceDescribeUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
